// E-voting system using Set (no UI) ---------------------
// - Use a Set to track which voter IDs have already voted.
// - Use a Set to store candidate names (unique list of candidates).
// - Use a Map to count votes per candidate.

class EVoting {
    constructor() {
        this.candidates = new Set();
        this.voters = new Set();
        this.votes = new Map();
    }

    addCandidate(name) {
        if (!name) return false;
        if (this.candidates.has(name)) return false;
        this.candidates.add(name);
        this.votes.set(name, 0);
        return true;
    }

    removeCandidate(name) {
        if (!this.candidates.has(name)) return false;
        this.candidates.delete(name);
        this.votes.delete(name);
        return true;
    }

    listCandidates() {
        return Array.from(this.candidates);
    }

    hasVoted(voterId) {
        return this.voters.has(voterId);
    }

    vote(voterId, candidate) {
        if (!voterId) return { ok: false, reason: 'invalid voter id' };
        if (!this.candidates.has(candidate)) return { ok: false, reason: 'unknown candidate' };
        if (this.voters.has(voterId)) return { ok: false, reason: 'already voted' };


        this.voters.add(voterId);
        this.votes.set(candidate, this.votes.get(candidate) + 1);
         // record 
        return { ok: true };
    }

    totalVotes() {
        let total = 0;
        for (const v of this.votes.values()) total += v;
        return total;
    }

    results() {
        const total = this.totalVotes();
        const rows = [];
        for (const candidate of this.candidates) {
            const count = this.votes.get(candidate) || 0;
            const pct = total === 0 ? 0 : (count / total) * 100;
            rows.push({ candidate, count, pct: +pct.toFixed(2) });
        }
        rows.sort((a, b) => b.count - a.count);
        return { total, rows };
    }

    resetElection() {
        this.voters.clear();
        for (const c of this.candidates) this.votes.set(c, 0);
    }
}

if (require.main === module) {
    // Sample usage
    const ev = new EVoting();

    ev.addCandidate('Alice');
    ev.addCandidate('Bob');
    ev.addCandidate('Charlie');

    console.log('Candidates:', ev.listCandidates());


    const actions = [
        ['v1', 'Alice'],
        ['v2', 'Bob'],
        ['v3', 'Alice'],
        ['v4', 'Charlie'],
        ['v2', 'Alice'],
        ['v5', 'Alice'],
        ['v6', 'Bob'],
    ];

    for (const [voter, candidate] of actions) {
        const res = ev.vote(voter, candidate);
        if (res.ok) {
            console.log(`${voter} voted for ${candidate}`);
        } else {
            console.log(`${voter} failed to vote: ${res.reason}`);
        }
    }

    const { total, rows } = ev.results();
    console.log('\nElection results:');
    console.log(`Total votes: ${total}`);
    for (const r of rows) {
        console.log(`${r.candidate}: ${r.count} votes (${r.pct}%)`);
    }

    // show that Set 
    console.log('\nHas v2 voted?', ev.hasVoted('v2'));

    ev.resetElection();
    console.log('\nAfter reset: total votes =', ev.totalVotes());
}

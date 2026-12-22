// Empty Mug, 3 PM: One Text, 160 Characters — make.fun entry
// "Lift, Peer, Sigh".
//
// Live verify 23:08 VN 22/12/2026: acceptingSubmissions true,
// status open, entryFeeUsd null, quota entry_fee null,
// can_submit true, entries_made 0, field 85 (88 titles scanned),
// paid places 5, pot $2.02, opened 22:48 VN 22/12, R1 cutoff
// 22:49 VN 23/12, deadline 22:50 VN 25/12. Gate: a program
// writes UTF-8 text of 1 to 160 characters, not only white
// space, to /output/entry.txt. The judge ranks the funniest,
// most in-voice, most on-subject mug text pairwise: a mug at
// 3 PM begging its owner for an afternoon refill, a specific
// surprising turn over a generic empty complaint, a thirsty
// dramatic desk voice, punch with the laugh in the last words,
// and clean everyday humour. One clean joke, not extra jokes.
//
// Field scan, 88 readable titles: refill 12, pen/pencil 10,
// ring 7, exact competition-title copies 7, empty-since-a-time
// 5, stapler 5, plant 4, grudge 3, union 3, u-up 3, watered 3,
// hostage 2, custody 2, coaster 2, paperweight 2, spoon 2,
// meeting 2, betrayal 2. The crowded mechanisms are demotion
// to pen holder, office-object alliances (stapler, spoon,
// coaster, plant), ring stains, grudge/hostage/custody threats,
// and empty-since timestamps. None of those words appears in
// the text below: respawn 0, peer 0, sigh 0, hopeful 0 in the
// scanned titles.
//
// Candidates considered, all counted:
// 1. Lifting/peering/sighing, coffee respawns, dignity (151).
// 2. Hiding a second coffee, checked, ninth check (150).
// 3. Hopeful lift/peer/sigh, felt all nine, no respawn (149).
// 4. Lifted six times, mug not a slot machine (150).
// 5. Shaking by the handle, last sip hide-and-seek (141).
// 6. Not a magic trick, 3:30 meeting face (126).
// 7. Warming hands on an empty mug (117).
// 8. Hopeful peek, bonus coffee under the stain (139).
//
// The chosen mechanism is the hopeful lift-peer-sigh ritual:
// every desk worker has picked up an empty mug, peered in as
// if coffee might have quietly reappeared, and sighed. That is
// mug point of view, physical and specific, and it needs no
// office-object sidekick, no threat, no timestamp grievance.
// "I felt all nine" gives the mug a memory and a count; the
// owner is caught in the act. "Coffee does not respawn" is
// the surprising turn, one gaming word a break room still
// gets. The beg is explicit ("Refill me") so the text stays
// on subject, and the last words carry the laugh: the mug
// offers to stop narrating the owner's disappointment, which
// it has plainly just done for the whole message.
//
// Revision pass (22/12/2026): the first draft explained the
// ritual in a full sentence ("You keep lifting me, peering
// in, and sighing like coffee respawns if you check again")
// and ended on the abstract word "dignity". A text message
// should sound texted, so the revision cuts to the three
// beats as a question the mug throws back — "That hopeful
// little lift, peer, sigh?" — adds the count "I felt all
// nine" so the mug catches the owner in the act, keeps the
// respawn turn, and spends the ending on a concrete promise
// with the laugh last: stop narrating your disappointment.
// 151 to 149 characters, same mechanism, tighter voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "3pm. That hopeful little lift, peer, sigh? I felt all nine. " +
  "Coffee does not respawn, bestie. Refill me and I will stop " +
  "narrating your disappointment.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
const LIMIT = 160;
if (text.trim().length < 1 || text.length > LIMIT) {
  throw new Error(`text is ${text.length} characters, gate allows 1-${LIMIT}`);
}
for (const needed of ["3pm", "Refill me"]) {
  if (!text.includes(needed)) {
    throw new Error(`missing required part: ${needed}`);
  }
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text + "\n", "utf8");
console.log(text);
console.log(`(${text.length}/${LIMIT} characters -> ${out})`);

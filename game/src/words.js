// Word Tide — the word list and the spelling checks built on it.
//
// WORD_BANK holds a few hundred common English words of 3 to 8 letters,
// written out by hand from everyday vocabulary. The game accepts exactly
// the words in this list, so the list is the game's whole dictionary:
// small enough to feel fair, big enough that a beach of nine letters
// almost always hides several words.

const WORD_BANK = `
act age ago aid aim air ale all and ant ape arc arm art ash ask ate awe axe
bad bag bar bat bay bed bee beg bet big bin bit bow box boy bud bug bun bus
but buy cab can cap car cat cod cog cop cow cry cub cue cup cut day den dew
did die dig dim dip dog dot dry due dug ear eat eel egg elf elk elm end era
eve eye fan far fat fed fee few fig fin fir fit fix flu fly fog for fox fry
fun fur gag gap gas gem get gig gin got gum gut guy gym ham has hat hay hen
her hey hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink
inn its ivy jam jar jaw jet job jog joy jug keg key kid kin kit lab lad lag
lap law lay led leg let lid lie lip lit log lot low mad man map mar mat may
men met mid mix mob mom mop mud mug nap net new nil nip nod nor not now nut
oak oar oat odd off oil old one orb ore our out owl own pad pal pan par pat
paw pay pea peg pen pep per pet pew pie pig pin pit pod pop pot pow pro pub
pun pup put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot
row rub rug rum run rut rye sad sag sap sat saw say sea see set sew she shy
sin sip sir sis sit six ski sky sly sob sod son sop sow soy spa spy sub sue
sum sun sup tab tag tan tap tar tax tea ten the tic tie tin tip toe ton too
top tot tow toy try tub tug tun two urn use van vat vet via vie vow wad wag
wan war was wax way web wed wee wet who why wig win wit woe wok won woo wow
yak yam yap yaw yen yep yes yet you yum zap zen zip zoo
able acid aged also area army atom aunt auto away baby back bake ball band
bank bare bark barn base bash bask bath beam bean bear beat beef been beer
bell belt bend bent best bias bike bill bind bird bite blew blow blue boat
body boil bold bolt bomb bond bone book boom boot bore born boss both bowl
bulb bulk bull bump burn bury bush busy cafe cage cake calf call calm came
camp cane cape card care carp cart case cash cast cave cell cent chat chef
chew chin chip chop cite city clad clam clan clap claw clay clip club clue
coal coat code coil coin cold colt comb come cone cook cool cope copy cord
core cork corn cost cozy crab crew crib crop crow cube cult curb cure curl
cute dale dame damp dare dark darn dart dash data date dawn daze dead deaf
deal dean dear debt deck deed deem deep deer deft deny desk dial dice died
diet dime dine ding dire dirt dish disk dive dole doll dome done doom door
dose dots dove down doze drab drag draw drew drip drop drum dual duck duct
dude duel duet dull duly dump dune dunk dusk dust duty each earn ears ease
east easy eats echo edge edit eggs else emit ends epic eras etch even ever
evil exam exit eyes face fact fade fail fair fake fame fans fare farm fast
fate fawn fear feat feed feel feet fell felt fern fest feud figs file fill
film find fine fins fire firm fish fist fits five fizz flag flat flaw flea
fled flee flex flip flit floe flog flow flub flue flux foal foam foil fold
folk fond font food fool foot ford fore fork form fort foul four fowl free
fret frog from fuel full fume fund funk furl fury fuse fuss gain gala gale
game gaps garb gasp gate gave gaze gear gems gene gent germ gets gift gild
gill gird girl give glad glam glen glib glow glue goal goat goes gold golf
gone gong good gore gown grab gram gray grid grim grin grip grit grow grub
guard guess guest guide guild guilt gulf gull gulp gums guns gust guts guys
hail hair half hall halo halt hand hang hard harm harp harsh hart hash haste
hate haul have hawk haze head heal heap hear heat heed heel held hell helm
help herb herd here hero hers hide high hike hill hint hips hire hiss hits
hive hoard hoax hobby hoes hogs hold hole holy home hone hood hoof hook hoop
hope horn hose host hour howl hubs hues huff huge hull hump hums hung hunt
hurl hurt hush husk huts hymn hype iced icon idea idle idol inch info inks
inns into ions iron isle itch item ivory jade jail jams jars jazz jeans jeep
jelly jerk jest jets jigs jinx jobs jock jogs join joke jolt jots jowl joys
judo jugs july jump june junk jury just jute keen keep kegs kept keys kick
kids kiln kilt kind king kink kins kiss kite kits knee knew knit knob knot
know labs lace lack lacy lady lags laid lake lamb lame lamp land lane laps
lard lark lash last late lava lawn laws lays lazy lead leaf leak lean leap
lease least leave ledge leech leek left legs lend lens lent less lets liar
lick lids lies life lift like lily limb lime limit limp line link lion lips
list live load loaf loan lock loft logs lone long look loom loop loot lord
lose loss lots loud love lows luck lull lump lung lure lurk lush lust lute
lynx lyre mace made mage maid mail main maze meal mean means meat meek meet
meld melt memo mend menu mere mesh mess metal meter mews mice mild mile milk
mill mime mind mine mini mink mint minus mire mirror mirth miss mist mite
mitt mix moan moat mock mode mold mole moll molt monk mood moon moor moose
mope more morn moss most moth move mows much muck muds mugs mule mull muse
mush music must mute mutt myth nail name nap narrow nasty navy near neat
neck need neem needy negate neighbor neither nerve nest nets never newt
next nice nick niece night nine noble nod noise none noon nor norm north
nose note noun nous novice now nude nudge null numb nurse nuts oak oboe
occur ocean octal odd ode odor off often ohio oil old olive omit once one
ones onion only onto open opera opal oral orb orbit orchid order organ
other otter ought ounce our ours out outer outlet oven over owe owl own
oxen pace pack pact pad page paid pail pain pair pale pall palm pan pane
panic pant paper par parade parcel pardon parent park part party pass past
paste pat patch path patio pause pave paw pawn peak peanut pear peas peck
peek peel peer peg pen pencil penny people pepper per perch perk perm pest
pet petal phase phone photo piano pick picnic pie piece pier pig pigeon
pike pile pill pilot pin pine pink pint pipe pit pitch pity pivot pizza
place plaid plain plan plane plant plate play plea plead pleas please pled
plenty plight plot plow ploy pluck plug plum plunge plural plus poach pocket
pod poem poet point poise poke pole police policy polish polite poll pond
pony pool poor pop pope pore pork port pose posh post pot pouch pound pour
pout power pram prank prattle pray preach precise predict prefer premium
prep present press pretty prevent price pride priest prime prince print
prior prism prison private prize probe problem proceed process produce
professor profile profit program progress project promise prompt prone
proof proper prose proud prove prowl prune psalm pub public puck puddle
puff pull pulp pulse pump pun punch pupil pure purge purity purple purse
push put putt puzzle pyre quack quail quaint quake qualm quark quart quash
quay queen queer quell query quest queue quick quid quiet quill quilt quit
quite quota quote rabbit race rack radar radio raid rail rain raise rake
rally ram ramp ranch random range rank rant rapid rare rash rasp rate ratel
rather ratio rattle rave raven raw razor reach react read ready real realm
reap rear reason rebel recall recent recipe recite reckon record redact
redeem reduce reed reef reel refer refine reflect reform refuge refuse
regain regard regime region regret regular reign rein relate relax relay
release relief rely remain remark remedy remind remote remove render renew
rent repair repay repel reply report repose reptile rescue resent reserve
reside resign resist resort respect rest result resume retain retire return
reunion reveal revenue reverse review revise revive revolt reward rhyme
rhythm rib rice rich rid ride ridge rifle right rigid rigor rile rim rind
ring rinse riot ripe rise risk ritual rival river road roam roar roast rob
robe robin robust rock rocket rod rogue role roll roof rook room roost root
rope rose rosy rot rotate rough round rouse route rove row royal rub rude
rue rug rule rum rumble rummage run rung rural rush rust rut ruth rye
`;

// The list above mixes lengths freely; the set below is what the game
// actually consults, and length is always read from the word itself.
export const WORDS = WORD_BANK.split(/\s+/).filter((w) => w.length >= 3 && w.length <= 8);
export const WORD_SET = new Set(WORDS);

/** Can `word` be spelled from the letters on the beach? Pool is an array of single letters. */
export function canSpell(pool, word) {
  const left = new Map();
  for (const ch of pool) left.set(ch, (left.get(ch) || 0) + 1);
  for (const ch of word) {
    const n = left.get(ch) || 0;
    if (n === 0) return false;
    left.set(ch, n - 1);
  }
  return true;
}

/** Every list word the beach can spell right now — the game uses this to
 *  promise the player that at least one word is always hiding in the tide. */
export function spellableWords(pool) {
  return WORDS.filter((w) => canSpell(pool, w));
}

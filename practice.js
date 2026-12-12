// Each pair practices the concept with a different situation.
const practiceTopics = [
  {match:/water|sanitation|sdg\s*6\b/i, items:[
    ['A school fixes leaking taps. Which measure best tracks the change?','Litres used per pupil per school day','The number of posters','The colour of each tap','Comparing water use per pupil accounts for changes in attendance.'],
    ['A village tests a new drinking-water treatment. What evidence should it collect?','Water quality measurements before and after treatment','The number of buckets sold','Pipe length alone','Testing the treated water measures the outcome directly.']]},
  {match:/energy|electric|solar|watt|fuel|sdg\s*7\b/i, items:[
    ['Two reading lamps are equally bright. What else should a library compare to lower its energy use?','Watts used over the same reading hours','The colour of the box','The number of buttons','Energy use depends on power and operating time.'],
    ['A solar clinic needs power after sunset. Which question matters most?','Can storage cover the clinic’s overnight energy needs?','Is the roof a dark colour?','How many visitors saw the panels?','Generation and use occur at different times. Storage must cover the overnight demand.']]},
  {match:/waste|food|consumption|sdg\s*12\b/i, items:[
    ['A canteen tests smaller serving spoons. What would show whether food waste falls?','Grams of leftovers per meal','The number of serving spoons','Total chairs in the canteen','Waste per meal lets you compare days with different visitor numbers.'],
    ['A repair café wants to track reuse. Which result is most informative?','Items still in use three months after repair','Leaflets printed','Number of tables at the event','Continued use measures whether the repairs extended product life.']]},
  {match:/climate|flood|heat|adaptation|sdg\s*13\b/i, items:[
    ['A city opens cooling rooms during heatwaves. What kind of climate action is this?','Adaptation to heat risk','Removal of greenhouse gases','Generation of electricity','Cooling rooms reduce harm from heat exposure.'],
    ['A coastal school raises its power sockets above expected flood levels. What is the intended outcome?','Less damage during flooding','Lower ocean temperatures','Fewer storms forming','Raising vulnerable equipment reduces the damage caused by flooding.']]},
  {match:/species|forest|habitat|biodiversity|sdg\s*15\b/i, items:[
    ['A park restores a habitat for native birds. What is a good follow-up?','Repeat bird surveys using the same method across seasons','Count new signs','Measure the fence colour','Consistent observations help track changes in the bird population.'],
    ['A road separates two patches of woodland. What could help wildlife move between them?','A protected habitat crossing','Brighter roadside adverts','More paved parking','A suitable crossing reconnects parts of a fragmented habitat.']]},
  {match:null, items:[
    ['Two neighbourhoods receive a new public service. How can you check who benefits?','Compare access for different groups before and after','Count launch photographs','Count the words in the announcement','Group-level comparisons can reveal changes hidden by a single total.'],
    ['A team wants to know whether a sustainability project worked. What should it establish first?','A baseline and a measurable outcome','A celebration date','The length of its final report','A baseline gives later measurements a meaningful point of comparison.']]}
];
function demoPractice(context, sequence) {
  const topic=practiceTopics.find(t=>t.match && t.match.test(context)) || practiceTopics.at(-1);
  const [q,best,second,third,why]=topic.items[sequence % topic.items.length];
  const choices=[second,third];
  const correct=sequence%3;
  choices.splice(correct,0,best);
  return {q,choices,correct,why};
}

const customName = document.getElementById('customName');
const generateButton = document.getElementById('generate');
const story = document.getElementById('story');

const storyTemplate = "It was a hot day, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Zahra saw the whole thing, but wasn’t surprised — :insertx: weighs 300 pounds, and it was a hot day.";

const insertX = ["Willy the Wizard", "Big Daddy", "Father Christmas"];
const insertY = ["the soup kitchen", "Disneyland", "the White House"];
const insertZ = ["spontaneously combusted", "melted into a puddle", "turned into a lizard and ran away"];

function randomValueFromArray(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

generateButton.addEventListener('click', () => {
  let newStory = storyTemplate;

  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  newStory = newStory.replaceAll(':insertx:', xItem);
  newStory = newStory.replace(':inserty:', yItem);
  newStory = newStory.replace(':insertz:', zItem);

  if (customName.value !== '') {
    newStory = newStory.replace('Zahra', customName.value);
  }

  story.textContent = newStory;
});

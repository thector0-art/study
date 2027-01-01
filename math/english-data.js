/* 영어 자료: 글, 낱말, 문장. 모두 이 앱을 위해 새로 쓴 것.
   꼭 지킬 것: 기록에는 몇 번째 자료인지만 있다. 그래서 순서를 바꾸거나 중간을 지우지 말고, 새 자료는 늘 맨 뒤에 더한다 */
(root => {
'use strict';
/* 시우 읽기(미국 5학년 안팎). [제목, 글, 질문 넷: 중심 생각, 자세한 내용, 미루어 알기, 글 속 낱말]. 질문: [물음, 정답, 오답 셋, 풀이] */
const READ = [
['The Honey Guide', `In parts of Africa, a small brown bird called the honeyguide has an unusual job. It leads people to beehives. When the bird finds a hive, it flies close to a person and makes a loud, chattering call. Then it flies from tree to tree and waits for the person to follow.

At the hive, the person uses smoke to calm the bees and takes the honey. The bird cannot open a hive by itself, because the bees would sting it. After the person leaves, the honeyguide eats the wax and the young insects that are left behind. Both partners get something they want. Scientists have learned that the birds even recognize special calls that local honey hunters have used for generations.`,
 [['What is the passage mostly about?', 'How a bird and people help each other find honey', ['Why bees sting people in Africa', 'How to build a beehive', 'Why honey is good for your health'], '새는 벌집을 알려 주고 사람은 벌집을 열어 줘요. 글 전체가 서로 돕는 이야기예요.'],
  ['What does the honeyguide eat after the person leaves?', 'Wax and young insects', ['Only honey', 'Leaves from the tree', 'Smoke and ashes'], '둘째 문단에 "eats the wax and the young insects"라고 나와요.'],
  ['Why does the bird most likely need a person?', 'It cannot safely open the hive alone', ['It does not know where hives are', 'It is afraid of trees', 'It wants to be a pet'], '혼자 벌집을 열면 벌에 쏘인다고 했으니, 안전하게 열어 줄 사람이 필요해요.'],
  ['In this passage, "partners" means', 'two sides that work together', ['two birds in a nest', 'people who are lost', 'insects in a hive'], '새와 사람이 함께 일하고 둘 다 얻는 것이 있으니 "함께하는 짝"이라는 뜻이에요.']]],
['Mina and the Broken Kite', `Mina had worked on her kite for two weeks. She had painted a silver dragon on it, and its tail was longer than her bedroom. On the morning of the contest, her little brother Jun tripped over it. The thin wooden frame snapped in two.

Jun's eyes filled with tears. Mina wanted to shout, but she took a slow breath instead. "Bring me the tape and a chopstick," she said. They worked side by side for an hour. The repaired kite was crooked, and the dragon now looked as if it were winking.

At the park, the crooked kite wobbled, dipped, and then climbed higher than any other. It did not win the prize for beauty. But the judges gave it a new one: Most Surprising Flight. Mina handed the ribbon to Jun.`,
 [['What is the main lesson of the story?', 'Staying calm can turn a problem into something good', ['You should never enter contests', 'Expensive kites fly the best', 'Brothers always break things'], '미나는 화내지 않고 함께 고쳤고, 그 덕분에 뜻밖의 상을 받았어요.'],
  ['What did Mina use to fix the kite?', 'Tape and a chopstick', ['Glue and a ruler', 'String and a pencil', 'A new wooden frame'], '미나가 "Bring me the tape and a chopstick"이라고 말했어요.'],
  ['Why did Mina most likely give the ribbon to Jun?', 'She wanted to show that she had forgiven him', ['She did not like the color', 'The judges told her to', 'Jun had painted the dragon'], '부러뜨려서 울던 동생과 함께 고쳤어요. 리본을 준 것은 이제 괜찮다는 마음이에요.'],
  ['In this story, "crooked" means', 'not straight', ['very heavy', 'brightly colored', 'brand new'], '부러진 것을 테이프로 붙여서 똑바르지 않고 비뚤어졌다는 뜻이에요.']]],
['Why Leaves Change Color', `Every autumn, the forests in many countries turn red, orange, and yellow. Where do these colors come from? The surprising answer is that some of them were there all along.

Leaves contain a green material called chlorophyll. It catches sunlight and helps the tree make food. In spring and summer there is so much chlorophyll that green hides every other color. When the days become shorter and cooler, the tree stops making it. The green fades, and the yellow and orange that were hidden can finally be seen.

Red is different. Many trees produce red color in autumn, when sugar is trapped in their leaves. That is why sunny days and cool nights often bring the brightest red forests.`,
 [['What is the best title for this passage?', 'The Secret Behind Autumn Colors', ['How to Plant a Tree', 'The Tallest Forests in the World', 'Why Summer Is So Hot'], '글 전체가 가을에 잎 색이 바뀌는 까닭을 설명해요.'],
  ['What does chlorophyll do for a tree?', 'It catches sunlight to help make food', ['It makes the roots longer', 'It keeps insects away', 'It turns sugar red'], '"It catches sunlight and helps the tree make food"라고 나와요.'],
  ['Which weather would most likely give the brightest red leaves?', 'Sunny days and cool nights', ['Dark days and warm nights', 'Heavy rain all week', 'Hot days and hot nights'], '마지막 문장에 맑은 낮과 서늘한 밤이 가장 밝은 빨강을 만든다고 했어요.'],
  ['In this passage, "fades" means', 'slowly disappears', ['grows quickly', 'becomes wet', 'makes a noise'], '초록이 사라져서 숨어 있던 색이 보이게 되니 "점점 옅어지다"라는 뜻이에요.']]],
['The Library on Four Legs', `In the mountains of Colombia, a teacher named Luis Soriano noticed that many of his students had no books at home. Some of them lived hours away from the nearest library, along paths too narrow for a car. So Luis decided to bring the library to them.

He loaded boxes of books onto two donkeys, Alfa and Beto, and set out on the weekend. At each village, children gathered under a tree to listen to a story and borrow books. The trips were not easy. The sun was fierce, the rivers were sometimes high, and the donkeys were often stubborn.

He began with about seventy books. As people heard about his work, they sent more, and his collection grew into the thousands.`,
 [['What is this passage mainly about?', 'A teacher who carries books to children in faraway villages', ['How to take care of donkeys', 'The largest library in Colombia', 'Children who do not like reading'], '당나귀로 먼 마을 아이들에게 책을 가져다주는 선생님 이야기예요.'],
  ['About how many books did Luis have at first?', 'Seventy', ['Seven', 'Seven hundred', 'Thousands'], '"He began with about seventy books"라고 나와요. 수천 권은 나중 이야기예요.'],
  ['Why did Luis use donkeys instead of a car?', 'The paths were too narrow for cars', ['Donkeys are faster than cars', 'He had lost his car', 'The children asked for donkeys'], '첫 문단에 길이 차가 다니기에는 너무 좁다고 했어요.'],
  ['In this passage, "stubborn" means', 'not willing to do what others want', ['very thirsty', 'quick and clever', 'afraid of books'], '여행이 쉽지 않았던 까닭으로 나왔으니, 당나귀가 고집을 부렸다는 뜻이에요.']]],
['Sleeping with One Eye Open', `Dolphins live in water, but they breathe air just as we do. This creates a problem. If a dolphin fell into a deep sleep, it might forget to come up for air and drown. So how does it rest?

A dolphin lets only half of its brain sleep at a time. The other half stays awake to control breathing and watch for danger. Even its eyes share the work. When the left side of the brain is resting, the right eye is usually closed, and the left eye stays open. After a while, the two sides switch.

Some birds can do the same thing. Ducks sleeping at the edge of a group often keep one eye open, while the ducks in the middle close both.`,
 [['What is the main idea of the passage?', 'Dolphins rest one half of the brain at a time', ['Dolphins never need to sleep', 'Ducks are smarter than dolphins', 'Dolphins sleep on land at night'], '돌고래가 뇌의 반쪽씩 쉬게 하며 잔다는 것이 글의 중심이에요.'],
  ['What does the awake half of the brain do?', 'It controls breathing and watches for danger', ['It dreams about food', 'It makes the dolphin swim backward', 'It closes both eyes'], '"to control breathing and watch for danger"라고 나와요.'],
  ['Why do ducks at the edge of a group most likely keep one eye open?', 'They are closer to danger', ['They are not tired', 'They cannot close both eyes', 'They want to see the sunrise'], '가장자리는 적이 먼저 다가오는 곳이라 지켜보아야 해요. 가운데 오리는 두 눈을 감아요.'],
  ['In this passage, "switch" means', 'trade places', ['turn on a light', 'stop working', 'grow larger'], '쉬던 쪽과 깨어 있던 쪽이 서로 바뀐다는 뜻이에요.']]],
['The Lighthouse Keeper\'s Daughter', `The storm had been growing since noon. Ada's father had rowed to town for supplies, and now the waves were too high for him to return. Ada was alone in the lighthouse, and it was almost dark.

She had watched her father light the lamp a hundred times, but she had never done it herself. Her hands trembled as she climbed the one hundred and twelve steps. The first match went out. So did the second. On the third try, a small flame appeared, and the great lamp began to glow.

All night Ada wound the heavy machine that turned the light. At dawn, a fishing boat came slowly into the harbor. Her father was standing on its deck. "We could not see the rocks," he called, "until we saw your light."`,
 [['What is the story mainly about?', 'A girl who keeps a lighthouse working during a storm', ['A father who forgets his supplies', 'A fisherman who buys a lamp', 'A girl who learns to row a boat'], '폭풍이 치는 밤에 에이다가 혼자 등대를 지킨 이야기예요.'],
  ['How many matches did Ada need to light the lamp?', 'Three', ['One', 'Two', 'Twelve'], '첫째와 둘째는 꺼졌고 "On the third try" 불이 붙었어요.'],
  ['What would most likely have happened without the light?', 'The boat might have hit the rocks', ['The storm would have stopped', 'Ada would have gone to town', 'The lamp would have broken'], '아버지가 "불빛을 보기 전에는 바위를 볼 수 없었다"고 했어요.'],
  ['In this story, "trembled" means', 'shook a little', ['became warm', 'held tightly', 'pointed up'], '처음 하는 일이라 무섭고 떨렸어요. 손이 떨렸다는 뜻이에요.']]],
['A Mistake That Stuck', `In 1968, a scientist named Spencer Silver was trying to invent a very strong glue. Instead, he made a very weak one. It stuck to things, but it could be peeled off easily and used again. Nobody knew what to do with it, and for years the glue was almost forgotten.

One of his coworkers, Art Fry, sang in a choir. He marked the songs in his book with bits of paper, but they kept falling out. One day he remembered Silver's weak glue. He put a little on a strip of paper, and it stayed in place without harming the page.

The company tested the idea, and in 1980 sticky notes went on sale across the United States. Today they are found on desks all over the world.`,
 [['What is the main idea of the passage?', 'A failed invention became useful in an unexpected way', ['Strong glue is always better', 'Singing in a choir is difficult', 'Scientists rarely make mistakes'], '실패한 약한 풀이 나중에 붙임쪽지가 되었다는 이야기예요.'],
  ['What problem did Art Fry have?', 'His paper bookmarks kept falling out', ['He could not sing well', 'His glue was too strong', 'He lost his songbook'], '"they kept falling out"에서 they는 책에 끼운 종잇조각이에요.'],
  ['Why was weak glue better for Fry\'s book?', 'It would not damage the pages', ['It was cheaper than paper', 'It had a nice smell', 'It made the book heavier'], '"without harming the page"라고 했으니 책장이 상하지 않는 것이 좋은 점이에요.'],
  ['In this passage, "peeled off" means', 'pulled away from a surface', ['painted over', 'cut in half', 'washed with soap'], '붙였다가 쉽게 떼어 다시 쓸 수 있다고 했으니 "떼어 내다"라는 뜻이에요.']]],
['Cities Under the Ground', `From above, an ant hill looks like a small pile of dirt. Below it, however, there may be a whole city. Tunnels connect dozens of rooms, and each room has a purpose. Some rooms store food. Others are nurseries, where workers clean and feed the young. In some nests, there are even rooms just for garbage.

No single ant is in charge of the plan. The queen does not give orders; her job is to lay eggs. Instead, each worker follows simple rules and responds to smells left by other ants. When a tunnel is damaged, the ants nearest to it begin repairs at once. Thousands of small decisions add up to a well-organized city.`,
 [['What is the passage mostly about?', 'How ants build and run an organized nest', ['How to get rid of ants', 'Why queens are the strongest ants', 'What ants eat in winter'], '개미집의 방과, 명령 없이도 잘 돌아가는 까닭을 설명해요.'],
  ['What is the queen\'s job?', 'To lay eggs', ['To give orders', 'To repair tunnels', 'To collect garbage'], '"her job is to lay eggs"라고 나와요. 명령은 하지 않아요.'],
  ['What can you conclude about ants from the passage?', 'They can work together without a leader', ['They cannot live without people', 'They prefer to work alone', 'They build a new nest every day'], '아무도 지휘하지 않는데도 작은 결정들이 모여 도시가 된다고 했어요.'],
  ['In this passage, "nurseries" are', 'places where the young are cared for', ['places to store food', 'rooms full of garbage', 'doors to the outside'], '바로 뒤에 일개미가 새끼를 씻기고 먹이는 곳이라고 설명해요.']]],
['The Last Seat on the Bus', `Daniel had just sat down when he saw the boy at the front of the bus. He was new. He held his lunch bag with both hands and looked from seat to seat. Every time he came near an empty place, someone slid a backpack onto it.

Daniel remembered his own first day, two years earlier. He remembered pretending to read a sign so that nobody would notice his red face. His friend Marcus was coming, and Daniel always saved a seat for him.

The bus began to move. Daniel picked up his backpack and put it on his knees. "You can sit here," he said. The boy sat down as if the seat might disappear. Across the aisle, Marcus grinned and squeezed in beside his sister.`,
 [['What is the story mainly about?', 'A boy who chooses to be kind to a new student', ['A boy who misses his bus', 'Two friends who have a fight', 'A student who forgets his lunch'], '대니얼이 새로 온 아이에게 자리를 내준 이야기예요.'],
  ['Who did Daniel usually save a seat for?', 'Marcus', ['The new boy', 'His sister', 'The driver'], '"Marcus was coming, and Daniel always saved a seat for him"이라고 나와요.'],
  ['Why did Daniel understand how the boy felt?', 'He had once been new himself', ['The boy told him a secret', 'They were brothers', 'He had read a book about it'], '2년 전 자기의 첫날을 떠올렸어요.'],
  ['"As if the seat might disappear" shows that the boy was', 'nervous', ['bored', 'angry', 'sleepy'], '자리가 없어질까 봐 얼른 앉을 만큼 마음이 조마조마했다는 뜻이에요.']]],
['Water That Falls Up', `Astronauts on the International Space Station cannot simply turn on a tap. Water does not pour there. Without the pull we feel on Earth, it floats in round, shaking balls. Astronauts drink from sealed bags with straws, and they wash their hair with a special shampoo that needs no rinsing.

Carrying water into space is extremely expensive, so almost none of it is wasted. Machines collect the sweat and breath in the air, and even urine, and clean them until they are safe to drink. The station can recover more than ninety percent of its water this way.

The idea may sound unpleasant. Yet one astronaut joked that today's coffee becomes tomorrow's coffee, and the cleaned water is purer than most water on Earth.`,
 [['What is the main idea of the passage?', 'Astronauts must use and reuse water in special ways', ['Astronauts do not need water', 'Space coffee tastes better', 'The space station is very old'], '우주에서 물을 쓰는 방법과 다시 쓰는 방법을 설명해요.'],
  ['Why is water reused on the space station?', 'Bringing it from Earth costs a lot', ['Astronauts like the taste', 'There is too much of it', 'Machines need practice'], '"Carrying water into space is extremely expensive"라고 나와요.'],
  ['What did the astronaut\'s joke mean?', 'The water in coffee is cleaned and used again', ['The coffee is always cold', 'Coffee arrives once a day', 'Nobody drinks coffee in space'], '오늘 마신 커피의 물이 깨끗해져 내일 다시 커피가 된다는 농담이에요.'],
  ['In this passage, "recover" means', 'get back', ['feel better', 'cover again', 'throw away'], '물을 90퍼센트 넘게 "되찾는다"는 뜻이에요. 병이 낫는다는 뜻으로 쓰인 것이 아니에요.']]],
['The Market of Lanterns', `Grandfather's stall was the oldest in the night market, and lately it was also the quietest. People walked past his paper lanterns to buy plastic ones that flashed and played music. "Perhaps it is time to close," he said.

That evening, the lights went out. The whole street turned black. The plastic lanterns, which had been plugged into the wall, were dark and silent. Somebody screamed, and a child started to cry.

Suri struck a match. One after another, she lit the candles inside her grandfather's lanterns and passed them down the street. Soon the market glowed in soft gold. When the power returned an hour later, no one was in a hurry to turn on the bright lights. And there was a line in front of Grandfather's stall.`,
 [['What is the main idea of the story?', 'Something old can still have great value', ['Night markets are dangerous', 'Plastic lanterns are cheaper', 'Children should not stay up late'], '잊혀 가던 종이 등이 정전 때 모두를 도왔어요.'],
  ['Why did the plastic lanterns stop working?', 'They needed electric power', ['They were too old', 'Suri broke them', 'Their candles burned out'], '벽에 꽂아 쓰던 것이라 정전이 되자 꺼졌어요.'],
  ['What will most likely happen next?', 'Grandfather will keep his stall open', ['Grandfather will sell plastic lanterns', 'The market will close forever', 'Suri will move to another city'], '가게 앞에 줄이 생겼으니 문을 닫지 않을 거예요.'],
  ['In this story, a "stall" is', 'a small shop in a market', ['a kind of candle', 'a dark street', 'a loud song'], '할아버지가 시장에서 등을 파는 작은 가게예요.']]],
['How Popcorn Pops', `A kernel of popcorn is like a tiny pressure cooker. Inside its hard shell there is soft starch and a small drop of water. When the kernel is heated, the water turns into steam. Steam needs much more space than water, but the shell will not let it out.

The pressure rises until the kernel reaches about 180 degrees Celsius. Then the shell breaks. The hot starch bursts out, cools in an instant, and becomes the white, fluffy shape we eat. The famous pop is the sound of steam escaping.

What about the kernels at the bottom of the bowl that never pop? Most of them are too dry or have a crack in the shell. Without enough trapped steam, there is no explosion.`,
 [['What does this passage explain?', 'What makes popcorn pop', ['How to grow corn', 'Why popcorn is healthy', 'Who invented the cooker'], '알갱이 속 물이 김이 되어 터지는 과정을 설명해요.'],
  ['What happens to the water when the kernel is heated?', 'It turns into steam', ['It turns into sugar', 'It freezes', 'It makes the shell softer'], '"the water turns into steam"이라고 나와요.'],
  ['A kernel with a cracked shell probably will not pop because', 'the steam can leak out', ['it is too heavy', 'it has too much water', 'it is already white'], '김이 갇혀 있어야 터져요. 금이 가면 김이 새어 나가요.'],
  ['In this passage, "trapped" means', 'kept inside and unable to get out', ['heated quickly', 'painted white', 'eaten slowly'], '껍질이 김을 내보내지 않아 안에 갇혀 있다는 뜻이에요.']]],
['The Girl Who Counted Stars', `Long ago, women were rarely allowed to work as scientists. Caroline Herschel was born in Germany in 1750. A childhood illness stopped her growth, and she was only about 130 centimeters tall. Her mother expected her to spend her life doing housework.

Instead, Caroline moved to England to live with her brother William, who built telescopes. At first she only wrote down what he saw. Then she began to search the sky herself. On cold nights, she kept watching even when her ink froze in its bottle.

In 1786, Caroline discovered a comet, and she went on to find several more. The king of England paid her a salary for her work. She is often called the first woman to be paid as a scientist.`,
 [['What is the passage mainly about?', 'A woman who became an important astronomer', ['A king who loved comets', 'A brother who sold telescopes', 'The history of housework'], '어려움을 딛고 천문학자가 된 캐럴라인 이야기예요.'],
  ['What did Caroline discover in 1786?', 'A comet', ['A planet', 'A telescope', 'A new ink'], '"In 1786, Caroline discovered a comet"라고 나와요.'],
  ['What does the frozen ink tell us about Caroline?', 'She was determined to keep working', ['She disliked writing', 'She forgot to close the bottle', 'She wanted to go home'], '잉크가 얼 만큼 추운 밤에도 관찰을 멈추지 않았어요.'],
  ['In this passage, a "salary" is', 'money paid regularly for work', ['a prize for singing', 'a kind of telescope', 'a letter from a king'], '왕이 일한 값으로 준 돈, 곧 봉급이에요.']]],
['The Wrong Backpack', `When Leo opened his backpack in class, he found a pair of ballet shoes, a jar of pickles, and a notebook that was not his. His science project, a model of a volcano, was gone.

Inside the notebook was a name: Priya, Room 12. Leo ran down the hall. In Room 12, a girl was staring at a paper volcano on her desk. "I have a dance show in ten minutes," she said, "and I can't dance in this."

They laughed and traded bags. Then Leo noticed the pickle jar was still in his hand. "What are these for?" he asked. "Good luck," said Priya. "I eat one before every show." She gave him one. It was terribly sour, but his volcano erupted perfectly that afternoon.`,
 [['What is the story mostly about?', 'Two students who mix up their bags', ['A dancer who is afraid of shows', 'A boy who hates science', 'A teacher who loses a notebook'], '리오와 프리야의 가방이 서로 바뀐 이야기예요.'],
  ['How did Leo find out whose bag it was?', 'He read a name in the notebook', ['He asked his teacher', 'He saw a photo', 'He recognized the shoes'], '"Inside the notebook was a name"이라고 나와요.'],
  ['Why did Priya say "I can\'t dance in this"?', 'She had a volcano instead of her shoes', ['Her shoes were too small', 'The room was too crowded', 'She had forgotten the dance'], '발레 신발 대신 화산 모형이 들어 있었어요.'],
  ['In this story, "erupted" means', 'burst out', ['fell asleep', 'became smaller', 'got lost'], '화산이 터져 나왔다는 뜻이에요. 과학 숙제가 잘되었다는 말이에요.']]],
['Bridges Made of Roots', `In the rainy hills of northeast India, rivers rise quickly and wooden bridges rot within a few years. The Khasi people found a better material: living trees.

They guide the long roots of rubber fig trees across a stream, sometimes through hollow tree trunks. The roots slowly grow toward the other side and take hold in the soil. Then more roots are woven together to form a floor and railings. The work demands patience. A bridge may need fifteen years or more before it is strong enough to use.

However, while ordinary bridges grow weaker with age, these grow stronger, because the trees are still alive. Some are believed to be more than a hundred years old. Those who begin a bridge often build it for their grandchildren.`,
 [['What is the main idea of the passage?', 'The Khasi people grow strong bridges from living roots', ['Wooden bridges are the best in the rain', 'Rubber trees are dangerous', 'Rivers in India are drying up'], '살아 있는 나무뿌리로 다리를 키우는 이야기예요.'],
  ['How long may a root bridge need before it can be used?', 'Fifteen years or more', ['Fifteen days', 'One year', 'A hundred years'], '"fifteen years or more"라고 나와요. 백 년은 오래된 다리의 나이예요.'],
  ['Why do builders often work for their grandchildren?', 'The bridge takes many years to finish', ['Children are better at climbing', 'Grandchildren pay for the work', 'The river will disappear soon'], '다 자라는 데 오래 걸려서 다음 세대가 더 많이 쓰게 돼요.'],
  ['In this passage, "rot" means', 'slowly break down and become weak', ['float on water', 'grow new leaves', 'turn to stone'], '비가 많아 나무다리가 몇 년 만에 썩는다는 뜻이에요.']]],
['The Chess Lesson', `Every Saturday, Hana played chess with Mr. Ortiz, the old man next door, and every Saturday she lost. "Once more," she would say, setting up the pieces again. He never let her win, and he never explained why she had lost unless she asked.

One rainy afternoon she finally asked. "You look only at your own plan," he told her. "Before each move, ask what I want to do." Hana went home and thought about that for a long time.

The next Saturday she played slowly. She studied his side of the board as carefully as her own. After two hours, Mr. Ortiz laid his king on its side and laughed out loud. "At last," he said, "I have someone to play with."`,
 [['What is the theme of the story?', 'Understanding others can help you improve', ['Winning is the only thing that matters', 'Old people are always right', 'Chess is a game of luck'], '상대가 무엇을 하려는지 생각하자 실력이 늘었어요.'],
  ['What advice did Mr. Ortiz give Hana?', 'To think about what her opponent wants', ['To play faster', 'To practice with her friends', 'To protect only her king'], '"ask what I want to do"라고 말했어요.'],
  ['What does it mean that he laid his king on its side?', 'He had lost the game', ['He was tired of sitting', 'He wanted to start over', 'He had broken a piece'], '체스에서 왕을 눕히면 졌다는 뜻이에요. 이어서 "드디어 함께 둘 사람이 생겼다"고 기뻐했어요.'],
  ['In this story, "studied" means', 'looked at carefully', ['read a textbook', 'did homework', 'moved quickly'], '상대 쪽 판을 주의 깊게 살폈다는 뜻이에요. 공부했다는 뜻이 아니에요.']]],
['Why We Yawn', `You yawn when you are tired. You also yawn when you are bored, and sometimes simply because someone else did. You may even yawn while reading this paragraph. But why do people yawn at all?

For a long time, many believed that yawning brings extra oxygen into the blood. When scientists tested this idea, they found it was probably wrong. People who breathed extra oxygen yawned just as much as before.

A newer idea is that yawning cools the brain. A deep breath of air and a wide stretch of the jaw may lower its temperature slightly, a little like opening a window in a hot room. Researchers are still collecting evidence, so the yawn, one of our most common actions, remains a small mystery.`,
 [['What is the passage mostly about?', 'Ideas about the reason people yawn', ['How to stop feeling tired', 'Why reading is boring', 'How oxygen is made'], '하품하는 까닭에 대한 옛 생각과 새 생각을 소개해요.'],
  ['What did scientists find about extra oxygen?', 'It did not change how much people yawned', ['It made people stop yawning', 'It made people fall asleep', 'It heated the brain'], '"yawned just as much as before"라고 나와요.'],
  ['Why does the author compare yawning to opening a window?', 'Both may cool something down', ['Both make a loud noise', 'Both need two hands', 'Both happen only at night'], '더운 방의 창문을 열면 시원해지듯 하품이 뇌를 식힐 수 있다는 말이에요.'],
  ['In this passage, "evidence" means', 'facts that help show something is true', ['a wide yawn', 'a hot room', 'a famous scientist'], '연구자들이 생각이 맞는지 보려고 모으는 "증거"예요.']]],
['The River Race', `The villages on the two sides of the river had raced each other every summer for eighty years. This year, the boat from the east side was ahead. Tomas could hear his team breathing together, and the finish line was close.

Then he heard a crack. Behind them, the west boat had struck a log, and water was pouring in. Its youngest rower, a boy of about ten, was clinging to the side.

"Stop rowing!" Tomas shouted. Nobody argued. They turned the boat around and pulled seven dripping rowers out of the water. With fourteen people aboard, they crossed the finish line so slowly that a duck passed them. That year, for the first time, both names were carved on the cup.`,
 [['What is the story mainly about?', 'A team that gives up winning to help its rivals', ['A boat that is too slow to race', 'A duck that wins a cup', 'Two villages that stop racing'], '이기기 직전에 멈추고 상대 팀을 구한 이야기예요.'],
  ['What did the west boat hit?', 'A log', ['A rock', 'The east boat', 'A bridge'], '"had struck a log"라고 나와요.'],
  ['Why were both names carved on the cup?', 'The two teams finished together', ['The cup was too big', 'The judges made a mistake', 'They had raced twice'], '열네 명이 한 배를 타고 함께 결승선을 지났어요.'],
  ['In this story, "clinging" means', 'holding on tightly', ['singing loudly', 'swimming away', 'looking back'], '물에 빠지지 않으려고 배 옆을 꽉 붙잡고 있었다는 뜻이에요.']]],
['Animals That Glow', `More than a kilometer below the surface, the ocean is completely dark. Sunlight cannot reach that depth. Yet the darkness is full of tiny lights, because many deep-sea animals make their own.

They produce light by mixing special chemicals in their bodies. Each animal uses it differently. The anglerfish hangs a glowing lure in front of its mouth, and curious fish swim right up to its teeth. Some shrimp shoot out a glowing cloud to confuse an enemy while they escape. Other animals flash patterns to find a mate.

Light like this is rare on land, though fireflies and a few mushrooms have it. In the deep ocean, it may be the most common way of sending a message.`,
 [['What is the main idea of the passage?', 'Deep-sea animals make light and use it in many ways', ['The ocean is too dark for life', 'Fireflies live in the sea', 'Anglerfish are the largest fish'], '깊은 바다 동물이 빛을 만들어 여러 가지로 쓴다는 글이에요.'],
  ['How does the anglerfish use its light?', 'To attract fish it can eat', ['To find its way home', 'To warm the water', 'To scare away divers'], '빛나는 미끼를 보고 온 물고기가 이빨 앞까지 온다고 했어요.'],
  ['Why would making light be especially useful in the deep ocean?', 'There is no sunlight there', ['The water is very shallow', 'There are many lamps', 'The fish are all blind'], '햇빛이 닿지 않아 깜깜하니 스스로 만든 빛이 쓸모가 커요.'],
  ['In this passage, a "lure" is', 'something used to attract an animal', ['a sharp tooth', 'a deep hole', 'a kind of shrimp'], '다른 물고기를 꾀어 오게 하는 "미끼"예요.']]],
['The Recipe Box', `When Grandma moved into our apartment, she brought one small wooden box. It was stuffed with cards written in a language I could not read. "Those are my recipes," she said. "And my diary."

I thought she was joking. But on Sunday she pulled out a stained card and began to cook. "This soup," she said, "I made on the day your mother was born. See the spot? I was chopping onions and crying, and not only because of the onions." Every card had a story. There was a cake from a wedding in the snow and bread from a year when there was almost nothing to eat.

Now we cook one card every week. She tells, and I write the story on the back in English. The box no longer closes.`,
 [['What is the story mainly about?', 'Learning a family\'s history through recipes', ['Opening a new restaurant', 'Moving to another country', 'Learning to bake a wedding cake'], '요리법 카드마다 담긴 가족 이야기를 배우는 글이에요.'],
  ['What does the narrator write on the back of the cards?', 'The stories in English', ['The price of food', 'New recipes', 'The names of guests'], '"I write the story on the back in English"라고 나와요.'],
  ['Why did Grandma call the box her diary?', 'Each recipe reminded her of a time in her life', ['She wrote the date on the lid', 'She kept it under her bed', 'She did not want anyone to cook'], '카드마다 그날의 추억이 있어서 일기와 같다는 말이에요.'],
  ['In this story, "stained" means', 'marked with spots', ['newly printed', 'folded in half', 'smelling sweet'], '바로 뒤에 "See the spot?"이라고 했으니 얼룩이 묻었다는 뜻이에요.']]],
['Smarter Than You Think', `Crows do not look very special, but they are among the cleverest birds on Earth. On an island in the South Pacific, crows make tools. They bend twigs into hooks and use them to pull insects out of holes in trees.

In one experiment, a crow was shown a tall tube that was half full of water. A treat was floating inside, too low to reach. The crow dropped in stones, one by one, until the water rose and the treat came within reach of its beak.

Crows also remember human faces. Researchers who wore a certain mask while catching crows were scolded by the birds years later, whenever they wore the same mask. Even crows that had never been caught joined in.`,
 [['What is the passage mostly about?', 'Ways in which crows show intelligence', ['How to catch a crow', 'Why crows are black', 'Islands in the South Pacific'], '도구, 물통 실험, 얼굴 기억이 모두 까마귀가 똑똑하다는 예예요.'],
  ['How did the crow get the treat?', 'It raised the water by dropping stones', ['It broke the tube', 'It drank all the water', 'It used a hook'], '돌을 하나씩 넣어 물을 높였어요. 갈고리는 다른 예예요.'],
  ['What does the last sentence suggest?', 'Crows can learn about danger from other crows', ['Masks frighten all birds', 'Crows enjoy meeting people', 'Young crows cannot fly'], '잡힌 적 없는 까마귀도 함께했으니 다른 까마귀에게서 배웠다고 볼 수 있어요.'],
  ['In this passage, "scolded" means', 'made angry sounds at', ['gave food to', 'flew away from', 'hid behind'], '자기들을 잡았던 가면을 보고 화내며 울어 댔다는 뜻이에요.']]],
['The Invisible Ink Club', `The club had four members, one rule, and a bottle of lemon juice. The rule was that every message had to be written in invisible ink. You dipped a brush in the juice, wrote on white paper, and let it dry. Nothing could be seen until the paper was held near a warm lamp. Then the letters turned brown, as if a ghost were writing them.

On Friday, Wen found a blank sheet in her desk. Her heart beat faster. At home she warmed it carefully and waited. Nothing appeared. She turned it over and tried again. Still nothing.

On Monday she asked the others about the secret message. "What message?" said Omar. "I just lent you some paper. You said you had run out."`,
 [['What is funny about the ending?', 'The secret message was only plain paper', ['The lemon juice was sour', 'The lamp did not work', 'Wen forgot the club rule'], '비밀 편지인 줄 알았는데 빌려준 빈 종이였어요.'],
  ['What makes the invisible writing appear?', 'Heat', ['Water', 'Sunglasses', 'More lemon juice'], '"held near a warm lamp"이면 글자가 갈색이 된다고 했어요.'],
  ['Why did Wen\'s heart beat faster?', 'She thought she had received a secret message', ['She had been running', 'She was afraid of ghosts', 'She had lost her homework'], '빈 종이를 보고 투명 잉크로 쓴 편지라고 생각했어요.'],
  ['In this story, "run out" means', 'had none left', ['went outside', 'moved quickly', 'finished a race'], '종이가 다 떨어졌다는 뜻이에요. 밖으로 뛰어나갔다는 뜻이 아니에요.']]],
['Seeds in the Ice', `On a cold island far north of Norway, a concrete door sticks out of a snowy mountain. Behind it, a long tunnel leads to one of the most important rooms in the world. It is filled with seeds.

Countries send copies of their seeds to this place, called the Svalbard Global Seed Vault. If a war, a disease, or a flood destroys a crop at home, the seeds can be sent back and planted again. The mountain is naturally frozen, so the seeds would stay cold for a long time even if the power failed.

This has already happened. When a seed center in Syria was cut off by war, scientists asked for their seeds back. They planted them in safer countries and later returned new seeds to the mountain.`,
 [['What is the main purpose of the vault?', 'To protect the world\'s crops by keeping spare seeds', ['To sell seeds to farmers', 'To grow plants in the snow', 'To study polar bears'], '씨앗 사본을 지켜 두었다가 필요할 때 돌려주는 곳이에요.'],
  ['What happened to the seed center in Syria?', 'It was cut off by war', ['It was frozen', 'It was flooded', 'It moved to Norway'], '"cut off by war"라고 나와요.'],
  ['Why is a frozen mountain a good place for the vault?', 'The seeds stay cold even without electricity', ['Snow helps seeds grow faster', 'It is close to many farms', 'Nobody knows where it is'], '전기가 끊겨도 산이 얼어 있어 씨앗이 오래 차갑게 있어요.'],
  ['In this passage, a "crop" is', 'a plant grown for food', ['a frozen door', 'a type of storm', 'a long tunnel'], '병이나 홍수가 망칠 수 있고 다시 심는 것이니 "농작물"이에요.']]],
['The Understudy', `For six weeks, Grace had learned every line of the play, but the lines were not hers. She was the understudy. If the star became ill, Grace would take her place. The star, Bella, had never been ill in her life.

Grace sat in the dark at every rehearsal and whispered the words. Sometimes she thought it was a waste of time. On opening night, she was helping with costumes when the director rushed in. Bella had no voice. She could not even say hello.

Grace put on the blue coat. Her knees felt like water. Then the curtain rose, and the first line was waiting for her, just where she had left it. Bella sat in the front row that night, and she clapped the loudest of all.`,
 [['What is the theme of the story?', 'Careful preparation pays off when a chance comes', ['Stars are never ill', 'It is better to work alone', 'Costumes make a play good'], '기회가 없을 것 같아도 준비한 덕분에 해낼 수 있었어요.'],
  ['Why couldn\'t Bella perform?', 'She had lost her voice', ['She forgot her lines', 'She missed the bus', 'She tore her coat'], '"Bella had no voice"라고 나와요.'],
  ['"Her knees felt like water" shows that Grace was', 'very nervous', ['very thirsty', 'swimming', 'standing in the rain'], '무릎에 힘이 빠질 만큼 떨렸다는 비유예요.'],
  ['In this story, an "understudy" is', 'someone ready to replace an actor', ['a student who fails a test', 'the director of a play', 'a person who sells tickets'], '바로 뒤에 주인공이 아프면 대신한다고 설명해요.']]]
];
/* 시우 낱말: [낱말, 뜻, 품사(n 이름, v 움직임, a 꾸밈), 예문([ ] 안이 낱말), 비슷한 말(없으면 '')] */
const WORD = `abandon|버리고 떠나다|v|The sailors had to [abandon] the sinking ship.|leave
ability|능력|n|Owls have the [ability] to see in the dark.|skill
absorb|빨아들이다|v|A sponge can [absorb] a lot of water.|
accurate|정확한|a|The clock is so [accurate] that it is never a second late.|exact
achieve|이루다|v|She worked hard to [achieve] her goal.|reach
adapt|적응하다|v|Camels can [adapt] to life in the desert.|adjust
admire|감탄하며 존경하다|v|We stopped to [admire] the beautiful painting.|respect
advantage|유리한 점|n|Being tall is an [advantage] in basketball.|benefit
ancient|아주 오래된, 고대의|a|The [ancient] temple is two thousand years old.|old
announce|발표하다|v|The principal will [announce] the winner at noon.|declare
anxious|불안해하는|a|He felt [anxious] before the big test.|worried
approach|다가가다|v|Walk slowly when you [approach] a wild animal.|
argue|말다툼하다|v|My brothers [argue] about who sits in front.|quarrel
arrange|가지런히 놓다, 정리하다|v|Please [arrange] the books in order of size.|organize
attempt|시도하다|v|The climbers will [attempt] to reach the top tomorrow.|try
attract|끌어당기다|v|Bright flowers [attract] bees.|
average|평균|n|The [average] of 4 and 6 is 5.|
avoid|피하다|v|Wear a coat to [avoid] catching a cold.|
balance|균형|n|The dancer lost her [balance] and fell.|
behavior|행동|n|The teacher praised the class for its good [behavior].|conduct
benefit|이로운 점|n|One [benefit] of exercise is better sleep.|advantage
border|국경, 경계|n|The river forms the [border] between the two countries.|edge
brief|짧은|a|The speech was so [brief] that it lasted one minute.|short
capture|붙잡다|v|The police tried to [capture] the thief.|catch
cautious|조심스러운|a|Be [cautious] when you cross an icy road.|careful
century|백 년, 세기|n|A [century] is one hundred years.|
challenge|도전, 어려운 일|n|Climbing the mountain was a real [challenge].|
climate|기후|n|The desert has a hot, dry [climate].|
collapse|무너지다|v|The old bridge may [collapse] under a heavy truck.|
combine|합치다|v|[Combine] the flour and eggs in a bowl.|mix
community|지역 사회, 공동체|n|Everyone in our [community] helped clean the park.|
compare|비교하다|v|Let's [compare] the two pictures and find the differences.|
compete|겨루다|v|Eight teams will [compete] for the gold cup.|
complain|불평하다|v|The guests began to [complain] about the cold soup.|
conclude|결론을 내리다|v|From the footprints, we can [conclude] that a bear was here.|
confident|자신 있는|a|She practiced a lot, so she felt [confident] on stage.|sure
confuse|헷갈리게 하다|v|The two similar signs may [confuse] drivers.|
consider|곰곰이 생각하다|v|Please [consider] my idea before you decide.|
construct|건설하다|v|It took three years to [construct] the stadium.|build
convince|설득하다, 믿게 하다|v|I tried to [convince] my parents to get a dog.|persuade
courage|용기|n|It took [courage] to tell the truth.|bravery
create|만들어 내다|v|Artists can [create] sculptures from old cans.|make
crowd|군중|n|A huge [crowd] gathered to watch the fireworks.|
curious|호기심이 많은|a|The [curious] kitten looked inside every box.|
damage|피해, 손상|n|The storm caused serious [damage] to the roof.|harm
decrease|줄어들다|v|If you turn off the heater, the temperature will [decrease].|reduce
defend|지키다, 방어하다|v|Bees sting to [defend] their hive.|protect
delay|늦추다, 미루다|v|Heavy snow may [delay] our flight.|
delicate|부서지기 쉬운, 섬세한|a|Hold the [delicate] glass with both hands.|fragile
demand|요구하다|v|The workers [demand] better pay.|
describe|묘사하다, 설명하다|v|Can you [describe] what the thief looked like?|
desert|사막|n|Very little rain falls in the [desert].|
destroy|파괴하다|v|A forest fire can [destroy] thousands of trees.|ruin
develop|발달하다, 개발하다|v|Engineers hope to [develop] a faster train.|
disappear|사라지다|v|The magician made the coin [disappear].|vanish
disaster|재난|n|The earthquake was a terrible [disaster].|
discover|발견하다|v|Scientists hope to [discover] a new planet.|find
distance|거리|n|The [distance] from my house to school is one kilometer.|
distant|먼|a|We heard thunder from a [distant] storm.|faraway
divide|나누다|v|[Divide] the cake into eight equal pieces.|separate
eager|몹시 하고 싶어 하는|a|The children were [eager] to open their presents.|
effect|영향, 결과|n|Too little sleep has a bad [effect] on your health.|result
effort|노력|n|With a little more [effort], you can finish the race.|
empty|비어 있는|a|The cookie jar is [empty] because we ate them all.|
encourage|용기를 북돋우다|v|Good coaches [encourage] their players after a loss.|
enormous|거대한|a|The blue whale is an [enormous] animal.|huge
entire|전체의|a|He ate the [entire] pizza by himself.|whole
environment|환경|n|Recycling helps protect the [environment].|
escape|탈출하다|v|The hamster tried to [escape] from its cage.|
essential|꼭 필요한|a|Water is [essential] for all living things.|necessary
evidence|증거|n|The detective looked for [evidence] at the scene.|proof
examine|자세히 살피다|v|The doctor will [examine] your ears.|inspect
excellent|아주 훌륭한|a|You got every answer right. [Excellent] work!|great
exhausted|몹시 지친|a|After the marathon, the runners were [exhausted].|tired
expand|커지다, 늘리다|v|Metal will [expand] when it gets hot.|
expensive|비싼|a|The diamond ring was too [expensive] to buy.|
experience|경험|n|Living on a farm was a wonderful [experience].|
experiment|실험|n|We did an [experiment] to see which plant grew faster.|
explore|탐험하다|v|Divers [explore] caves under the sea.|
extinct|멸종한|a|Dinosaurs have been [extinct] for millions of years.|
familiar|익숙한|a|I heard a [familiar] voice and knew it was my aunt.|
famous|유명한|a|The [famous] singer could not walk outside without fans.|
fierce|사나운|a|The [fierce] lion showed its teeth.|
flexible|잘 구부러지는, 유연한|a|Rubber is [flexible], so it bends without breaking.|
float|물에 뜨다|v|Wood can [float] on water, but a stone sinks.|
frequent|자주 일어나는|a|Rain is [frequent] in the rainforest.|
generous|너그러운, 잘 나누어 주는|a|The [generous] boy shared his lunch every day.|
gradually|조금씩, 차츰|d|The sky [gradually] turned from black to pink.|slowly
guard|지키다|v|Two soldiers [guard] the palace gate.|protect
habit|습관|n|Brushing your teeth is a good [habit].|
harvest|수확하다|v|Farmers [harvest] rice in autumn.|gather
hesitate|망설이다|v|Don't [hesitate] to ask if you need help.|pause
honest|정직한|a|An [honest] person returns a lost wallet.|truthful
ignore|무시하다|v|Try to [ignore] the noise and keep reading.|
imagine|상상하다|v|Close your eyes and [imagine] you can fly.|
immediately|곧바로|d|Call for help [immediately] if you see a fire.|instantly
improve|나아지다, 좋게 하다|v|Practice every day to [improve] your piano skills.|
include|포함하다|v|Does the price [include] breakfast?|contain
increase|늘어나다|v|The number of visitors will [increase] in summer.|grow
independent|독립적인|a|Cats are more [independent] than dogs.|
ingredient|재료|n|Flour is the main [ingredient] in bread.|
injure|다치게 하다|v|Wear a helmet so you don't [injure] your head.|hurt
invent|발명하다|v|Who will [invent] a car that runs on water?|
invisible|보이지 않는|a|Air is [invisible], but we can feel it move.|unseen
journey|여행, 여정|n|The [journey] across the ocean took two months.|trip
knowledge|지식|n|Reading books is a good way to gain [knowledge].|
launch|쏘아 올리다, 시작하다|v|They will [launch] the rocket at dawn.|
locate|위치를 찾아내다|v|Use the map to [locate] the hidden treasure.|find
lonely|외로운|a|The puppy felt [lonely] when everyone left.|
massive|크고 무거운|a|A [massive] rock blocked the whole road.|huge
measure|재다|v|Use a ruler to [measure] the line.|
mention|언급하다|v|Did she [mention] my name in her letter?|
method|방법|n|Boiling is one [method] of cooking eggs.|way
mystery|수수께끼, 신비|n|How the cat got on the roof is a [mystery].|puzzle
narrow|좁은|a|The path was so [narrow] that we walked in a line.|
native|그 지역에서 태어난, 토박이의|a|Kangaroos are [native] to Australia.|
necessary|필요한|a|A passport is [necessary] to travel abroad.|essential
neglect|돌보지 않다|v|If you [neglect] a plant, it will die.|
observe|관찰하다|v|We used a telescope to [observe] the moon.|watch
obstacle|장애물|n|The horse jumped over every [obstacle].|barrier
obvious|뻔한, 분명한|a|With chocolate on his face, it was [obvious] who ate the cake.|clear
occur|일어나다, 생기다|v|Earthquakes often [occur] in Japan.|happen
opinion|의견|n|In my [opinion], summer is the best season.|view
opportunity|기회|n|The trip was a great [opportunity] to practice English.|chance
ordinary|평범한|a|It looked like an [ordinary] stone, but it was gold.|common
passenger|승객|n|Each [passenger] must wear a seat belt.|
patient|참을성 있는|a|Be [patient] and wait for your turn.|
perform|공연하다, 해내다|v|The band will [perform] three songs tonight.|
permit|허락하다|v|The museum does not [permit] photos.|allow
persuade|설득하다|v|He tried to [persuade] me to join the team.|convince
plenty|넉넉한 양|n|Don't hurry. We have [plenty] of time.|
polite|예의 바른|a|It is [polite] to say thank you.|
population|인구|n|The [population] of the city is nine million.|
predict|예측하다|v|Dark clouds help us [predict] rain.|
prepare|준비하다|v|We need an hour to [prepare] dinner.|
preserve|보존하다|v|Salt was used to [preserve] meat.|
prevent|막다|v|Washing your hands can [prevent] illness.|stop
protect|보호하다|v|Sunscreen can [protect] your skin.|defend
provide|제공하다|v|Cows [provide] us with milk.|supply
purpose|목적|n|The [purpose] of a key is to open a lock.|goal
rapid|빠른|a|The [rapid] river carried the boat away in seconds.|fast
rare|드문|a|Snow is [rare] in hot countries.|unusual
realize|깨닫다|v|I did not [realize] it was so late.|
recognize|알아보다|v|I didn't [recognize] you in that costume.|
recover|회복하다|v|She needs a week to [recover] from the flu.|
reduce|줄이다|v|Turn off the lights to [reduce] waste.|decrease
refuse|거절하다|v|My little sister will [refuse] to eat onions.|
region|지역|n|This [region] is known for its apples.|area
release|놓아주다|v|After fixing its wing, we will [release] the bird.|free
remain|남아 있다|v|Please [remain] in your seats until the bus stops.|stay
remove|없애다, 벗기다|v|[Remove] your shoes before you enter.|
repair|고치다|v|Can you [repair] my broken bicycle?|fix
require|필요로 하다|v|Most plants [require] sunlight to grow.|need
rescue|구조하다|v|Firefighters climbed up to [rescue] the cat.|save
respect|존중|n|Treat your grandparents with [respect].|
responsible|책임이 있는|a|Who is [responsible] for feeding the fish today?|
reveal|드러내다, 밝히다|v|The magician never will [reveal] his secret.|show
reward|보상|n|They offered a [reward] to anyone who found the dog.|prize
scarce|부족한, 드문|a|Water is [scarce] in the desert.|
search|찾아보다|v|We had to [search] the whole house for the keys.|
severe|심한|a|The [severe] storm knocked down many trees.|harsh
shelter|피난처, 쉴 곳|n|The hikers found [shelter] in a cave when it rained.|
similar|비슷한|a|The twins look so [similar] that I mix them up.|alike
solution|해결책|n|We finally found a [solution] to the problem.|answer
solve|풀다|v|It took me an hour to [solve] the puzzle.|
source|근원, 원천|n|The sun is our main [source] of light.|origin
spacious|널찍한|a|The [spacious] room could hold fifty people.|roomy
struggle|애쓰다, 힘겨워하다|v|Many students [struggle] with fractions at first.|
surface|표면|n|A leaf floated on the [surface] of the pond.|
surround|둘러싸다|v|Tall mountains [surround] the village.|
survive|살아남다|v|A cactus can [survive] with very little water.|
temporary|잠시 동안의|a|The tent was a [temporary] home until the house was fixed.|
tradition|전통|n|Eating rice cake soup on New Year's Day is a [tradition].|custom
transport|실어 나르다|v|Trucks [transport] fruit to the city.|carry
treasure|보물|n|The pirates buried their [treasure] on an island.|
unusual|특이한, 흔치 않은|a|It is [unusual] to see snow in May.|strange
valuable|값비싼, 귀중한|a|The [valuable] painting is kept in a safe.|precious
variety|여러 가지, 다양함|n|The shop sells a [variety] of cheeses.|
vast|광대한|a|The [vast] ocean stretched as far as we could see.|huge
victory|승리|n|The team celebrated its [victory] with a parade.|win
volunteer|자원봉사자|n|A [volunteer] works without being paid.|
wander|거닐다, 떠돌다|v|We like to [wander] through the old streets with no plan.|roam
warn|경고하다|v|The sign will [warn] drivers about the curve.|
weary|지친, 피곤한|a|The [weary] traveler fell asleep at once.|tired
wisdom|지혜|n|People asked the old woman for advice because of her [wisdom].|
witness|목격자|n|A [witness] saw the accident and called the police.|`.split('\n').map(l => l.split('|'));
/* 시우 문장 규칙: [빈칸 문장, 정답, 오답 셋, 풀이] */
const GRAM = [
['She ___ to school every day.', 'walks', ['walk', 'walking', 'are walk'], 'she처럼 한 사람이 늘 하는 일에는 동사 끝에 s를 붙여요.'],
['They ___ soccer yesterday.', 'played', ['play', 'plays', 'will play'], 'yesterday(어제)가 있으니 지난 일이에요. play는 played로 바뀌어요.'],
['I ___ a strange noise last night.', 'heard', ['hear', 'hears', 'heared'], 'last night은 지난 일이고, hear는 heard로 바뀌어요.'],
['This box is ___ than that one.', 'heavier', ['heavy', 'heaviest', 'more heavier'], 'than이 있으면 둘을 견주는 말이에요. heavy는 heavier로 바뀌어요.'],
['Mount Everest is the ___ mountain in the world.', 'highest', ['high', 'higher', 'more high'], '세상에서 "가장" 높으니 the와 함께 highest를 써요.'],
['There ___ three apples on the table.', 'are', ['is', 'am', 'be'], '사과가 셋이라 여럿이므로 are를 써요.'],
['Tom and I ___ best friends.', 'are', ['is', 'am', 'was'], 'Tom and I는 우리 둘, 곧 여럿이므로 are예요.'],
['She has ___ finished her homework.', 'already', ['yesterday', 'tomorrow', 'ago'], 'has finished(벌써 마쳤다)와 어울리는 말은 already예요. yesterday와 ago는 has와 함께 쓰지 않아요.'],
['Look! The baby ___ now.', 'is sleeping', ['sleeps', 'slept', 'sleep'], '지금 하고 있는 일은 is와 ing를 써요.'],
['We ___ visit our uncle next week.', 'will', ['did', 'was', 'have'], 'next week은 앞으로의 일이라 will을 써요.'],
['He can ___ very fast.', 'run', ['runs', 'ran', 'running'], 'can 뒤에는 동사를 처음 모습 그대로 써요.'],
['I stayed home ___ I was sick.', 'because', ['but', 'or', 'so'], '집에 있었던 까닭이 뒤에 나오니 because예요.'],
['It was raining, ___ we took an umbrella.', 'so', ['because', 'but', 'or'], '비가 온 결과로 우산을 챙겼으니 so예요.'],
['I like cats, ___ my sister likes dogs.', 'but', ['because', 'so', 'if'], '나와 동생이 서로 다르니 but이에요.'],
['These shoes are not mine. They are ___.', 'hers', ['her', 'she', 'him'], '"그 아이의 것"은 hers예요. her 뒤에는 물건 이름이 와야 해요.'],
['The dog wagged ___ tail.', 'its', ['it\'s', 'it', 'their'], '"그것의"는 its예요. it\'s는 it is를 줄인 말이에요.'],
['How ___ water do you drink every day?', 'much', ['many', 'few', 'long'], '물은 하나, 둘 셀 수 없어서 much를 써요.'],
['How ___ books did you read?', 'many', ['much', 'little', 'far'], '책은 셀 수 있으니 many를 써요.'],
['We saw two ___ in the field.', 'mice', ['mouse', 'mouses', 'mices'], 'mouse가 둘 이상이면 mice로 바뀌어요.'],
['Three ___ were playing in the park.', 'children', ['child', 'childs', 'childrens'], 'child가 둘 이상이면 children이에요.'],
['She sings ___.', 'beautifully', ['beautiful', 'beauty', 'more beautiful'], '어떻게 노래하는지 꾸미는 말이라 ly가 붙은 beautifully예요.'],
['My birthday is ___ March.', 'in', ['on', 'at', 'to'], '달 앞에는 in을 써요.'],
['The party starts ___ seven o\'clock.', 'at', ['in', 'on', 'of'], '시각 앞에는 at을 써요.'],
['We have no school ___ Sunday.', 'on', ['in', 'at', 'from'], '요일 앞에는 on을 써요.'],
['If it ___ tomorrow, we will stay inside.', 'rains', ['rain', 'will rains', 'rained'], 'if가 들어간 쪽은 앞으로의 일이라도 rains라고 써요.'],
['I enjoy ___ comic books.', 'reading', ['read', 'to reading', 'reads'], 'enjoy 뒤에는 ing를 붙인 말이 와요.'],
['He wants ___ a pilot.', 'to be', ['be', 'being', 'is'], 'want 뒤에는 to를 써요.'],
['The window ___ by the ball.', 'was broken', ['broke', 'breaks', 'was broke'], '창문이 깬 것이 아니라 깨졌으니 was broken이에요.'],
['She is the girl ___ won the race.', 'who', ['which', 'where', 'when'], '사람을 설명할 때는 who를 써요.'],
['This is the house ___ I was born.', 'where', ['who', 'when', 'what'], '곳을 설명할 때는 where를 써요.'],
['I have lived here ___ 2020.', 'since', ['for', 'ago', 'during'], '"2020년부터 지금까지"이니 since예요. for 뒤에는 기간이 와요.'],
['We waited ___ two hours.', 'for', ['since', 'at', 'from'], '"두 시간 동안"처럼 기간 앞에는 for를 써요.'],
['You ___ touch the stove. It is hot!', 'must not', ['must', 'can', 'should'], '뜨거우니 "만지면 안 된다"는 must not이에요.'],
['___ you ever been to Jeju Island?', 'Have', ['Did', 'Are', 'Do'], 'been이 있으니 "가 본 적 있니?"는 Have로 물어요.'],
['There is ___ elephant in the picture.', 'an', ['a', 'two', 'many'], 'elephant는 소리가 모음으로 시작해서 an을 써요.'],
['Neither of the answers ___ correct.', 'is', ['are', 'were', 'be'], 'neither는 "둘 중 하나도 아니다"라서 하나로 보고 is를 써요.'],
['While I was cooking, the phone ___.', 'rang', ['rings', 'ring', 'is ringing'], '요리하던 중에 일어난 지난 일이라 rang이에요.'],
['She asked me where ___.', 'I lived', ['did I live', 'do I live', 'lived I'], '문장 속에 들어간 물음은 순서가 보통 문장과 같아요.'],
['The soup smells ___.', 'good', ['well', 'goodly', 'nicely'], 'smell, taste, look 뒤에는 good처럼 모습을 나타내는 말을 써요.'],
['He is as ___ as his father.', 'tall', ['taller', 'tallest', 'more tall'], 'as와 as 사이에는 tall을 그대로 써요.']
];
/* 연우 짧은 낱말: [낱말, 그림, 뜻, 헷갈리는 낱말 셋] */
const CVC = `cat|🐱|고양이|cap,cut,can
bat|🦇|박쥐|bad,but,bag
hat|🎩|모자|ham,hot,hit
van|🚐|승합차|fan,vet,can
bag|👜|가방|bat,big,bug
map|🗺️|지도|mop,man,mad
pan|🍳|프라이팬|pen,pin,pat
man|👨|남자 어른|map,men,mat
hen|🐔|암탉|ten,hat,pen
pen|🖊️|펜|pan,pin,pet
bed|🛏️|침대|bad,red,beg
ten|🔟|열, 10|hen,tin,net
leg|🦵|다리|log,let,beg
red|🟥|빨강|bed,rod,rid
web|🕸️|거미줄|wet,wed,wig
pig|🐷|돼지|pin,peg,big
pin|📌|핀|pen,pan,pig
six|6️⃣|여섯, 6|sit,mix,sip
kid|🧒|아이|kit,lid,did
dog|🐶|개|dig,log,dot
fox|🦊|여우|box,fix,fog
box|📦|상자|fox,bax,bog
log|🪵|통나무|leg,dog,lot
sun|☀️|해|sit,run,son
bus|🚌|버스|bug,but,bun
cup|☕|컵|cap,cut,pup
bug|🐛|벌레|bag,hug,big
nut|🥜|땅콩, 견과|net,cut,not
hut|🛖|오두막|hat,hot,cut
bun|🍔|햄버거 빵|bus,run,ban`.split('\n').map(l => { const [w, e, k, o] = l.split('|'); return [w, e, k, o.split(',')]; });
/* 알파벳: [글자, 그림 낱말, 그림, 우리말] (첫소리 공부에 쓴다. X는 끝소리라서 box) */
const ABC = `a|apple|🍎|사과
b|ball|⚽|공
c|cat|🐱|고양이
d|dog|🐶|개
e|egg|🥚|달걀
f|fish|🐟|물고기
g|goat|🐐|염소
h|hat|🎩|모자
i|ink|🖋️|잉크
j|juice|🧃|주스
k|key|🔑|열쇠
l|lion|🦁|사자
m|monkey|🐵|원숭이
n|nose|👃|코
o|octopus|🐙|문어
p|pig|🐷|돼지
q|queen|👸|여왕
r|rabbit|🐰|토끼
s|sun|☀️|해
t|tiger|🐯|호랑이
u|umbrella|☂️|우산
v|violin|🎻|바이올린
w|watermelon|🍉|수박
x|box|📦|상자
y|yo-yo|🪀|요요
z|zebra|🦓|얼룩말`.split('\n').map(l => l.split('|'));
const D = { READ, WORD, GRAM, CVC, ABC };
if (typeof module !== 'undefined') module.exports = D; else root.EnglishData = D;
})(this);

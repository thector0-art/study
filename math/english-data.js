/* 영어 자료: 글, 낱말, 문장. 모두 이 앱을 위해 새로 쓴 것.
   꼭 지킬 것: 기록에는 몇 번째 자료인지만 있다. 그래서 순서를 바꾸거나 중간을 지우지 말고, 새 자료는 늘 맨 뒤에 더한다 */
(root => {
'use strict';
/* 시우 읽기(미국 5학년 안팎). [제목, 글, 질문 넷: 중심 생각, 자세한 내용, 미루어 알기, 글 속 낱말]. 질문: [물음, 정답, 오답 셋, 풀이] */
const READ = [
['The Honey Guide', `In parts of Africa, a small brown bird called the honeyguide has an unusual job. It leads people to beehives. When the bird finds a hive, it flies close to a person and makes a loud, chattering call. Then it flies from tree to tree and waits for the person to follow.

At the hive, the person uses smoke to calm the bees and takes the honey. The bird cannot open a hive by itself, because the bees would sting it. After the person leaves, the honeyguide eats the wax and the young insects that are left behind. Both partners get something they want. Scientists have learned that the birds even recognize special calls that local honey hunters have used for generations.`,
 [['What is the passage mostly about?', 'How a bird and people help each other find honey', ['Why wild bees often sting people who walk in Africa', 'How to build a beehive', 'Why honey is good for your health'], '새는 벌집을 알려 주고 사람은 벌집을 열어 줘요. 글 전체가 서로 돕는 이야기예요.'],
  ['What does the honeyguide eat after the person leaves?', 'Wax and young insects', ['Only honey', 'Leaves from the tree', 'Smoke and ashes'], '둘째 문단에 "eats the wax and the young insects"라고 나와요.'],
  ['Why does the bird most likely need a person?', 'It cannot safely open the hive alone', ['It does not know where any of the hives are', 'It is afraid of trees', 'It wants to be a pet'], '혼자 벌집을 열면 벌에 쏘인다고 했으니, 안전하게 열어 줄 사람이 필요해요.'],
  ['In this passage, "partners" means', 'two sides that work together', ['two young birds sitting in a nest', 'people who are lost', 'insects in a hive'], '새와 사람이 함께 일하고 둘 다 얻는 것이 있으니 "함께하는 짝"이라는 뜻이에요.']]],
['Mina and the Broken Kite', `Mina had worked on her kite for two weeks. She had painted a silver dragon on it, and its tail was longer than her bedroom. On the morning of the contest, her little brother Jun tripped over it. The thin wooden frame snapped in two.

Jun's eyes filled with tears. Mina wanted to shout, but she took a slow breath instead. "Bring me the tape and a chopstick," she said. They worked side by side for an hour. The repaired kite was crooked, and the dragon now looked as if it were winking.

At the park, the crooked kite wobbled, dipped, and then climbed higher than any other. It did not win the prize for beauty. But the judges gave it a new one: Most Surprising Flight. Mina handed the ribbon to Jun.`,
 [['What is the main lesson of the story?', 'Staying calm can turn a problem into something good', ['You should never enter a contest with an old kite', 'Expensive kites fly the best', 'Brothers always break things'], '미나는 화내지 않고 함께 고쳤고, 그 덕분에 뜻밖의 상을 받았어요.'],
  ['What did Mina use to fix the kite?', 'Tape and a chopstick', ['Glue and a ruler', 'String and a pencil', 'A new wooden frame'], '미나가 "Bring me the tape and a chopstick"이라고 말했어요.'],
  ['Why did Mina most likely give the ribbon to Jun?', 'She wanted to show that she had forgiven him', ['She did not like the color of the ribbon very much', 'The judges told her to', 'Jun had painted the dragon'], '부러뜨려서 울던 동생과 함께 고쳤어요. 리본을 준 것은 이제 괜찮다는 마음이에요.'],
  ['In this story, "crooked" means', 'not straight', ['very heavy', 'brightly colored', 'brand new'], '부러진 것을 테이프로 붙여서 똑바르지 않고 비뚤어졌다는 뜻이에요.']]],
['Why Leaves Change Color', `Every autumn, the forests in many countries turn red, orange, and yellow. Where do these colors come from? The surprising answer is that some of them were there all along.

Leaves contain a green material called chlorophyll. It catches sunlight and helps the tree make food. In spring and summer there is so much chlorophyll that green hides every other color. When the days become shorter and cooler, the tree stops making it. The green fades, and the yellow and orange that were hidden can finally be seen.

Red is different. Many trees produce red color in autumn, when sugar is trapped in their leaves. That is why sunny days and cool nights often bring the brightest red forests.`,
 [['What is the best title for this passage?', 'The Secret Behind Autumn Colors', ['How to Plant a Tree', 'The Tallest Forests in the World', 'Why Summer Is So Hot'], '글 전체가 가을에 잎 색이 바뀌는 까닭을 설명해요.'],
  ['What does chlorophyll do for a tree?', 'It catches sunlight to help make food', ['It makes the roots grow much longer', 'It keeps insects away', 'It turns sugar red'], '"It catches sunlight and helps the tree make food"라고 나와요.'],
  ['Which weather would most likely give the brightest red leaves?', 'Sunny days and cool nights', ['Dark days and warm nights', 'Heavy rain all week', 'Hot days and hot nights'], '마지막 문장에 맑은 낮과 서늘한 밤이 가장 밝은 빨강을 만든다고 했어요.'],
  ['In this passage, "fades" means', 'slowly disappears', ['grows very quickly', 'becomes wet', 'makes a noise'], '초록이 사라져서 숨어 있던 색이 보이게 되니 "점점 옅어지다"라는 뜻이에요.']]],
['The Library on Four Legs', `In the mountains of Colombia, a teacher named Luis Soriano noticed that many of his students had no books at home. Some of them lived hours away from the nearest library, along paths too narrow for a car. So Luis decided to bring the library to them.

He loaded boxes of books onto two donkeys, Alfa and Beto, and set out on the weekend. At each village, children gathered under a tree to listen to a story and borrow books. The trips were not easy. The sun was fierce, the rivers were sometimes high, and the donkeys were often stubborn.

He began with about seventy books. As people heard about his work, they sent more, and his collection grew into the thousands.`,
 [['What is this passage mainly about?', 'A teacher who carries books to children in faraway villages', ['How to take care of donkeys that live in dry mountain villages', 'The largest library in Colombia', 'Children who do not like reading'], '당나귀로 먼 마을 아이들에게 책을 가져다주는 선생님 이야기예요.'],
  ['About how many books did Luis have at first?', 'Seventy', ['Seven', 'Seven hundred', 'Thousands'], '"He began with about seventy books"라고 나와요. 수천 권은 나중 이야기예요.'],
  ['Why did Luis use donkeys instead of a car?', 'The paths were too narrow for cars', ['Donkeys can run much faster than cars', 'He had lost his car', 'The children asked for donkeys'], '첫 문단에 길이 차가 다니기에는 너무 좁다고 했어요.'],
  ['In this passage, "stubborn" means', 'not willing to do what others want', ['very thirsty after a long, hot walk', 'quick and clever', 'afraid of books'], '여행이 쉽지 않았던 까닭으로 나왔으니, 당나귀가 고집을 부렸다는 뜻이에요.']]],
['Sleeping with One Eye Open', `Dolphins live in water, but they breathe air just as we do. This creates a problem. If a dolphin fell into a deep sleep, it might forget to come up for air and drown. So how does it rest?

A dolphin lets only half of its brain sleep at a time. The other half stays awake to control breathing and watch for danger. Even its eyes share the work. When the left side of the brain is resting, the right eye is usually closed, and the left eye stays open. After a while, the two sides switch.

Some birds can do the same thing. Ducks sleeping at the edge of a group often keep one eye open, while the ducks in the middle close both.`,
 [['What is the main idea of the passage?', 'Dolphins rest one half of the brain at a time', ['Dolphins are so strong that they never need to sleep', 'Ducks are smarter than dolphins', 'Dolphins sleep on land at night'], '돌고래가 뇌의 반쪽씩 쉬게 하며 잔다는 것이 글의 중심이에요.'],
  ['What does the awake half of the brain do?', 'It controls breathing and watches for danger', ['It dreams about food', 'It makes the dolphin swim backward in the dark', 'It closes both eyes'], '"to control breathing and watch for danger"라고 나와요.'],
  ['Why do ducks at the edge of a group most likely keep one eye open?', 'They are closer to danger', ['They are not tired', 'They cannot close both eyes', 'They want to see the sunrise'], '가장자리는 적이 먼저 다가오는 곳이라 지켜보아야 해요. 가운데 오리는 두 눈을 감아요.'],
  ['In this passage, "switch" means', 'trade places', ['turn on a light', 'stop working', 'grow larger'], '쉬던 쪽과 깨어 있던 쪽이 서로 바뀐다는 뜻이에요.']]],
['The Lighthouse Keeper\'s Daughter', `The storm had been growing since noon. Ada's father had rowed to town for supplies, and now the waves were too high for him to return. Ada was alone in the lighthouse, and it was almost dark.

She had watched her father light the lamp a hundred times, but she had never done it herself. Her hands trembled as she climbed the one hundred and twelve steps. The first match went out. So did the second. On the third try, a small flame appeared, and the great lamp began to glow.

All night Ada wound the heavy machine that turned the light. At dawn, a fishing boat came slowly into the harbor. Her father was standing on its deck. "We could not see the rocks," he called, "until we saw your light."`,
 [['What is the story mainly about?', 'A girl who keeps a lighthouse working during a storm', ['A father who forgets to buy supplies for his family', 'A fisherman who buys a lamp', 'A girl who learns to row a boat'], '폭풍이 치는 밤에 에이다가 혼자 등대를 지킨 이야기예요.'],
  ['How many matches did Ada need to light the lamp?', 'Three', ['One', 'Two', 'Twelve'], '첫째와 둘째는 꺼졌고 "On the third try" 불이 붙었어요.'],
  ['What would most likely have happened without the light?', 'The boat might have hit the rocks', ['The storm would have stopped at once', 'Ada would have gone to town', 'The lamp would have broken'], '아버지가 "불빛을 보기 전에는 바위를 볼 수 없었다"고 했어요.'],
  ['In this story, "trembled" means', 'shook a little', ['became warm', 'held tightly', 'pointed up'], '처음 하는 일이라 무섭고 떨렸어요. 손이 떨렸다는 뜻이에요.']]],
['A Mistake That Stuck', `In 1968, a scientist named Spencer Silver was trying to invent a very strong glue. Instead, he made a very weak one. It stuck to things, but it could be peeled off easily and used again. Nobody knew what to do with it, and for years the glue was almost forgotten.

One of his coworkers, Art Fry, sang in a choir. He marked the songs in his book with bits of paper, but they kept falling out. One day he remembered Silver's weak glue. He put a little on a strip of paper, and it stayed in place without harming the page.

The company tested the idea, and in 1980 sticky notes went on sale across the United States. Today they are found on desks all over the world.`,
 [['What is the main idea of the passage?', 'A failed invention became useful in an unexpected way', ['Strong glue is always more useful than weak glue', 'Singing in a choir is difficult', 'Scientists rarely make mistakes'], '실패한 약한 풀이 나중에 붙임쪽지가 되었다는 이야기예요.'],
  ['What problem did Art Fry have?', 'His paper bookmarks kept falling out', ['He could not sing well', 'His glue was too strong for thin paper', 'He lost his songbook'], '"they kept falling out"에서 they는 책에 끼운 종잇조각이에요.'],
  ['Why was weak glue better for Fry\'s book?', 'It would not damage the pages', ['It was cheaper than paper', 'It had a nice smell', 'It made the book heavier'], '"without harming the page"라고 했으니 책장이 상하지 않는 것이 좋은 점이에요.'],
  ['In this passage, "peeled off" means', 'pulled away from a surface', ['painted over with a dark color', 'cut in half', 'washed with soap'], '붙였다가 쉽게 떼어 다시 쓸 수 있다고 했으니 "떼어 내다"라는 뜻이에요.']]],
['Cities Under the Ground', `From above, an ant hill looks like a small pile of dirt. Below it, however, there may be a whole city. Tunnels connect dozens of rooms, and each room has a purpose. Some rooms store food. Others are nurseries, where workers clean and feed the young. In some nests, there are even rooms just for garbage.

No single ant is in charge of the plan. The queen does not give orders; her job is to lay eggs. Instead, each worker follows simple rules and responds to smells left by other ants. When a tunnel is damaged, the ants nearest to it begin repairs at once. Thousands of small decisions add up to a well-organized city.`,
 [['What is the passage mostly about?', 'How ants build and run an organized nest', ['How to get rid of the ants in your garden', 'Why queens are the strongest ants', 'What ants eat in winter'], '개미집의 방과, 명령 없이도 잘 돌아가는 까닭을 설명해요.'],
  ['What is the queen\'s job?', 'To lay eggs', ['To give orders', 'To repair tunnels', 'To collect garbage'], '"her job is to lay eggs"라고 나와요. 명령은 하지 않아요.'],
  ['What can you conclude about ants from the passage?', 'They can work together without a leader', ['They cannot live without help from people', 'They prefer to work alone', 'They build a new nest every day'], '아무도 지휘하지 않는데도 작은 결정들이 모여 도시가 된다고 했어요.'],
  ['In this passage, "nurseries" are', 'places where the young are cared for', ['places where the workers keep leaves', 'rooms full of garbage', 'doors to the outside'], '바로 뒤에 일개미가 새끼를 씻기고 먹이는 곳이라고 설명해요.']]],
['The Last Seat on the Bus', `Daniel had just sat down when he saw the boy at the front of the bus. He was new. He held his lunch bag with both hands and looked from seat to seat. Every time he came near an empty place, someone slid a backpack onto it.

Daniel remembered his own first day, two years earlier. He remembered pretending to read a sign so that nobody would notice his red face. His friend Marcus was coming, and Daniel always saved a seat for him.

The bus began to move. Daniel picked up his backpack and put it on his knees. "You can sit here," he said. The boy sat down as if the seat might disappear. Across the aisle, Marcus grinned and squeezed in beside his sister.`,
 [['What is the story mainly about?', 'A boy who chooses to be kind to a new student', ['A boy who misses his bus and has to walk to school', 'Two friends who have a fight', 'A student who forgets his lunch'], '대니얼이 새로 온 아이에게 자리를 내준 이야기예요.'],
  ['Who did Daniel usually save a seat for?', 'Marcus', ['The new boy', 'His sister', 'The driver'], '"Marcus was coming, and Daniel always saved a seat for him"이라고 나와요.'],
  ['Why did Daniel understand how the boy felt?', 'He had once been new himself', ['The boy told him a secret', 'They were brothers', 'He had read a book about it'], '2년 전 자기의 첫날을 떠올렸어요.'],
  ['"As if the seat might disappear" shows that the boy was', 'nervous', ['bored', 'angry', 'sleepy'], '자리가 없어질까 봐 얼른 앉을 만큼 마음이 조마조마했다는 뜻이에요.']]],
['Water That Falls Up', `Astronauts on the International Space Station cannot simply turn on a tap. Water does not pour there. Without the pull we feel on Earth, it floats in round, shaking balls. Astronauts drink from sealed bags with straws, and they wash their hair with a special shampoo that needs no rinsing.

Carrying water into space is extremely expensive, so almost none of it is wasted. Machines collect the sweat and breath in the air, and even urine, and clean them until they are safe to drink. The station can recover more than ninety percent of its water this way.

The idea may sound unpleasant. Yet one astronaut joked that today's coffee becomes tomorrow's coffee, and the cleaned water is purer than most water on Earth.`,
 [['What is the main idea of the passage?', 'Astronauts must use and reuse water in special ways', ['Astronauts can live for a long time without any water', 'Space coffee tastes better', 'The space station is very old'], '우주에서 물을 쓰는 방법과 다시 쓰는 방법을 설명해요.'],
  ['Why is water reused on the space station?', 'Bringing it from Earth costs a lot', ['Astronauts like the taste', 'There is too much of it on the station', 'Machines need practice'], '"Carrying water into space is extremely expensive"라고 나와요.'],
  ['What did the astronaut\'s joke mean?', 'The water in coffee is cleaned and used again', ['The coffee is always served very cold in space', 'Coffee arrives once a day', 'Nobody drinks coffee in space'], '오늘 마신 커피의 물이 깨끗해져 내일 다시 커피가 된다는 농담이에요.'],
  ['In this passage, "recover" means', 'get back', ['feel better', 'cover again', 'throw away'], '물을 90퍼센트 넘게 "되찾는다"는 뜻이에요. 병이 낫는다는 뜻으로 쓰인 것이 아니에요.']]],
['The Market of Lanterns', `Grandfather's stall was the oldest in the night market, and lately it was also the quietest. People walked past his paper lanterns to buy plastic ones that flashed and played music. "Perhaps it is time to close," he said.

That evening, the lights went out. The whole street turned black. The plastic lanterns, which had been plugged into the wall, were dark and silent. Somebody screamed, and a child started to cry.

Suri struck a match. One after another, she lit the candles inside her grandfather's lanterns and passed them down the street. Soon the market glowed in soft gold. When the power returned an hour later, no one was in a hurry to turn on the bright lights. And there was a line in front of Grandfather's stall.`,
 [['What is the main idea of the story?', 'Something old can still have great value', ['Night markets are dangerous for small children', 'Plastic lanterns are cheaper', 'Children should not stay up late'], '잊혀 가던 종이 등이 정전 때 모두를 도왔어요.'],
  ['Why did the plastic lanterns stop working?', 'They needed electric power', ['They were too old', 'Suri broke them', 'Their candles burned out'], '벽에 꽂아 쓰던 것이라 정전이 되자 꺼졌어요.'],
  ['What will most likely happen next?', 'Grandfather will keep his stall open', ['Grandfather will sell plastic lanterns', 'The market will close forever', 'Suri will move to another city'], '가게 앞에 줄이 생겼으니 문을 닫지 않을 거예요.'],
  ['In this story, a "stall" is', 'a small shop in a market', ['a kind of candle that smells sweet', 'a dark street', 'a loud song'], '할아버지가 시장에서 등을 파는 작은 가게예요.']]],
['How Popcorn Pops', `A kernel of popcorn is like a tiny pressure cooker. Inside its hard shell there is soft starch and a small drop of water. When the kernel is heated, the water turns into steam. Steam needs much more space than water, but the shell will not let it out.

The pressure rises until the kernel reaches about 180 degrees Celsius. Then the shell breaks. The hot starch bursts out, cools in an instant, and becomes the white, fluffy shape we eat. The famous pop is the sound of steam escaping.

What about the kernels at the bottom of the bowl that never pop? Most of them are too dry or have a crack in the shell. Without enough trapped steam, there is no explosion.`,
 [['What does this passage explain?', 'What makes popcorn pop', ['How to grow corn', 'Why popcorn is healthy', 'Who invented the cooker'], '알갱이 속 물이 김이 되어 터지는 과정을 설명해요.'],
  ['What happens to the water when the kernel is heated?', 'It turns into steam', ['It turns into sugar', 'It freezes', 'It makes the shell softer'], '"the water turns into steam"이라고 나와요.'],
  ['A kernel with a cracked shell probably will not pop because', 'the steam can leak out', ['it is too heavy', 'it has too much water', 'it is already white'], '김이 갇혀 있어야 터져요. 금이 가면 김이 새어 나가요.'],
  ['In this passage, "trapped" means', 'kept inside and unable to get out', ['heated quickly until it turns brown', 'painted white', 'eaten slowly'], '껍질이 김을 내보내지 않아 안에 갇혀 있다는 뜻이에요.']]],
['The Girl Who Counted Stars', `Long ago, women were rarely allowed to work as scientists. Caroline Herschel was born in Germany in 1750. A childhood illness stopped her growth, and she was only about 130 centimeters tall. Her mother expected her to spend her life doing housework.

Instead, Caroline moved to England to live with her brother William, who built telescopes. At first she only wrote down what he saw. Then she began to search the sky herself. On cold nights, she kept watching even when her ink froze in its bottle.

In 1786, Caroline discovered a comet, and she went on to find several more. The king of England paid her a salary for her work. She is often called the first woman to be paid as a scientist.`,
 [['What is the passage mainly about?', 'A woman who became an important astronomer', ['A king who loved to look for comets at night', 'A brother who sold telescopes', 'The history of housework'], '어려움을 딛고 천문학자가 된 캐럴라인 이야기예요.'],
  ['What did Caroline discover in 1786?', 'A comet', ['A planet', 'A telescope', 'A new ink'], '"In 1786, Caroline discovered a comet"라고 나와요.'],
  ['What does the frozen ink tell us about Caroline?', 'She was determined to keep working', ['She disliked writing', 'She forgot to close the bottle', 'She wanted to go home'], '잉크가 얼 만큼 추운 밤에도 관찰을 멈추지 않았어요.'],
  ['In this passage, a "salary" is', 'money paid regularly for work', ['a prize given to the best singer', 'a kind of telescope', 'a letter from a king'], '왕이 일한 값으로 준 돈, 곧 봉급이에요.']]],
['The Wrong Backpack', `When Leo opened his backpack in class, he found a pair of ballet shoes, a jar of pickles, and a notebook that was not his. His science project, a model of a volcano, was gone.

Inside the notebook was a name: Priya, Room 12. Leo ran down the hall. In Room 12, a girl was staring at a paper volcano on her desk. "I have a dance show in ten minutes," she said, "and I can't dance in this."

They laughed and traded bags. Then Leo noticed the pickle jar was still in his hand. "What are these for?" he asked. "Good luck," said Priya. "I eat one before every show." She gave him one. It was terribly sour, but his volcano erupted perfectly that afternoon.`,
 [['What is the story mostly about?', 'Two students who mix up their bags', ['A dancer who is afraid of shows', 'A boy who hates science', 'A teacher who loses a notebook'], '리오와 프리야의 가방이 서로 바뀐 이야기예요.'],
  ['How did Leo find out whose bag it was?', 'He read a name in the notebook', ['He asked his teacher whose bag it was', 'He saw a photo', 'He recognized the shoes'], '"Inside the notebook was a name"이라고 나와요.'],
  ['Why did Priya say "I can\'t dance in this"?', 'She had a volcano instead of her shoes', ['Her shoes were too small to dance in', 'The room was too crowded', 'She had forgotten the dance'], '발레 신발 대신 화산 모형이 들어 있었어요.'],
  ['In this story, "erupted" means', 'burst out', ['fell asleep', 'became smaller', 'got lost'], '화산이 터져 나왔다는 뜻이에요. 과학 숙제가 잘되었다는 말이에요.']]],
['Bridges Made of Roots', `In the rainy hills of northeast India, rivers rise quickly and wooden bridges rot within a few years. The Khasi people found a better material: living trees.

They guide the long roots of rubber fig trees across a stream, sometimes through hollow tree trunks. The roots slowly grow toward the other side and take hold in the soil. Then more roots are woven together to form a floor and railings. The work demands patience. A bridge may need fifteen years or more before it is strong enough to use.

However, while ordinary bridges grow weaker with age, these grow stronger, because the trees are still alive. Some are believed to be more than a hundred years old. Those who begin a bridge often build it for their grandchildren.`,
 [['What is the main idea of the passage?', 'The Khasi people grow strong bridges from living roots', ['Wooden bridges are the strongest ones in rainy places', 'Rubber trees are dangerous', 'Rivers in India are drying up'], '살아 있는 나무뿌리로 다리를 키우는 이야기예요.'],
  ['How long may a root bridge need before it can be used?', 'Fifteen years or more', ['Fifteen days', 'One year', 'A hundred years'], '"fifteen years or more"라고 나와요. 백 년은 오래된 다리의 나이예요.'],
  ['Why do builders often work for their grandchildren?', 'The bridge takes many years to finish', ['Children are much better at climbing bridges', 'Grandchildren pay for the work', 'The river will disappear soon'], '다 자라는 데 오래 걸려서 다음 세대가 더 많이 쓰게 돼요.'],
  ['In this passage, "rot" means', 'slowly break down and become weak', ['float on water', 'grow new leaves', 'turn to stone'], '비가 많아 나무다리가 몇 년 만에 썩는다는 뜻이에요.']]],
['The Chess Lesson', `Every Saturday, Hana played chess with Mr. Ortiz, the old man next door, and every Saturday she lost. "Once more," she would say, setting up the pieces again. He never let her win, and he never explained why she had lost unless she asked.

One rainy afternoon she finally asked. "You look only at your own plan," he told her. "Before each move, ask what I want to do." Hana went home and thought about that for a long time.

The next Saturday she played slowly. She studied his side of the board as carefully as her own. After two hours, Mr. Ortiz laid his king on its side and laughed out loud. "At last," he said, "I have someone to play with."`,
 [['What is the theme of the story?', 'Understanding others can help you improve', ['Winning is the only thing that matters', 'Old people are always right', 'Chess is a game of luck'], '상대가 무엇을 하려는지 생각하자 실력이 늘었어요.'],
  ['What advice did Mr. Ortiz give Hana?', 'To think about what her opponent wants', ['To play every move faster than her friends', 'To practice with her friends', 'To protect only her king'], '"ask what I want to do"라고 말했어요.'],
  ['What does it mean that he laid his king on its side?', 'He had lost the game', ['He was tired of sitting', 'He wanted to start over', 'He had broken a piece'], '체스에서 왕을 눕히면 졌다는 뜻이에요. 이어서 "드디어 함께 둘 사람이 생겼다"고 기뻐했어요.'],
  ['In this story, "studied" means', 'looked at carefully', ['read a textbook', 'did homework', 'moved quickly'], '상대 쪽 판을 주의 깊게 살폈다는 뜻이에요. 공부했다는 뜻이 아니에요.']]],
['Why We Yawn', `You yawn when you are tired. You also yawn when you are bored, and sometimes simply because someone else did. You may even yawn while reading this paragraph. But why do people yawn at all?

For a long time, many believed that yawning brings extra oxygen into the blood. When scientists tested this idea, they found it was probably wrong. People who breathed extra oxygen yawned just as much as before.

A newer idea is that yawning cools the brain. A deep breath of air and a wide stretch of the jaw may lower its temperature slightly, a little like opening a window in a hot room. Researchers are still collecting evidence, so the yawn, one of our most common actions, remains a small mystery.`,
 [['What is the passage mostly about?', 'Ideas about the reason people yawn', ['How to stop feeling tired', 'Why reading is boring', 'How oxygen is made'], '하품하는 까닭에 대한 옛 생각과 새 생각을 소개해요.'],
  ['What did scientists find about extra oxygen?', 'It did not change how much people yawned', ['It made most of the people stop yawning', 'It made people fall asleep', 'It heated the brain'], '"yawned just as much as before"라고 나와요.'],
  ['Why does the author compare yawning to opening a window?', 'Both may cool something down', ['Both make a loud noise', 'Both need two hands', 'Both happen only at night'], '더운 방의 창문을 열면 시원해지듯 하품이 뇌를 식힐 수 있다는 말이에요.'],
  ['In this passage, "evidence" means', 'facts that help show something is true', ['a very wide yawn that lasts a long time', 'a hot room', 'a famous scientist'], '연구자들이 생각이 맞는지 보려고 모으는 "증거"예요.']]],
['The River Race', `The villages on the two sides of the river had raced each other every summer for eighty years. This year, the boat from the east side was ahead. Tomas could hear his team breathing together, and the finish line was close.

Then he heard a crack. Behind them, the west boat had struck a log, and water was pouring in. Its youngest rower, a boy of about ten, was clinging to the side.

"Stop rowing!" Tomas shouted. Nobody argued. They turned the boat around and pulled seven dripping rowers out of the water. With fourteen people aboard, they crossed the finish line so slowly that a duck passed them. That year, for the first time, both names were carved on the cup.`,
 [['What is the story mainly about?', 'A team that gives up winning to help its rivals', ['A boat that is much too slow to finish the race', 'A duck that wins a cup', 'Two villages that stop racing'], '이기기 직전에 멈추고 상대 팀을 구한 이야기예요.'],
  ['What did the west boat hit?', 'A log', ['A rock', 'The east boat', 'A bridge'], '"had struck a log"라고 나와요.'],
  ['Why were both names carved on the cup?', 'The two teams finished together', ['The cup was too big to carry home', 'The judges made a mistake', 'They had raced twice'], '열네 명이 한 배를 타고 함께 결승선을 지났어요.'],
  ['In this story, "clinging" means', 'holding on tightly', ['singing in a loud voice', 'swimming away', 'looking back'], '물에 빠지지 않으려고 배 옆을 꽉 붙잡고 있었다는 뜻이에요.']]],
['Animals That Glow', `More than a kilometer below the surface, the ocean is completely dark. Sunlight cannot reach that depth. Yet the darkness is full of tiny lights, because many deep-sea animals make their own.

They produce light by mixing special chemicals in their bodies. Each animal uses it differently. The anglerfish hangs a glowing lure in front of its mouth, and curious fish swim right up to its teeth. Some shrimp shoot out a glowing cloud to confuse an enemy while they escape. Other animals flash patterns to find a mate.

Light like this is rare on land, though fireflies and a few mushrooms have it. In the deep ocean, it may be the most common way of sending a message.`,
 [['What is the main idea of the passage?', 'Deep-sea animals make light and use it in many ways', ['The ocean is too dark for any living thing to grow', 'Fireflies live in the sea', 'Anglerfish are the largest fish'], '깊은 바다 동물이 빛을 만들어 여러 가지로 쓴다는 글이에요.'],
  ['How does the anglerfish use its light?', 'To attract fish it can eat', ['To find its way home', 'To warm the water', 'To scare away divers'], '빛나는 미끼를 보고 온 물고기가 이빨 앞까지 온다고 했어요.'],
  ['Why would making light be especially useful in the deep ocean?', 'There is no sunlight there', ['The water is very shallow', 'There are many lamps', 'The fish are all blind'], '햇빛이 닿지 않아 깜깜하니 스스로 만든 빛이 쓸모가 커요.'],
  ['In this passage, a "lure" is', 'something used to attract an animal', ['a sharp tooth used to cut up food', 'a deep hole', 'a kind of shrimp'], '다른 물고기를 꾀어 오게 하는 "미끼"예요.']]],
['The Recipe Box', `When Grandma moved into our apartment, she brought one small wooden box. It was stuffed with cards written in a language I could not read. "Those are my recipes," she said. "And my diary."

I thought she was joking. But on Sunday she pulled out a stained card and began to cook. "This soup," she said, "I made on the day your mother was born. See the spot? I was chopping onions and crying, and not only because of the onions." Every card had a story. There was a cake from a wedding in the snow and bread from a year when there was almost nothing to eat.

Now we cook one card every week. She tells, and I write the story on the back in English. The box no longer closes.`,
 [['What is the story mainly about?', 'Learning a family\'s history through recipes', ['Opening a new restaurant', 'Moving to another country', 'Learning to bake a wedding cake'], '요리법 카드마다 담긴 가족 이야기를 배우는 글이에요.'],
  ['What does the narrator write on the back of the cards?', 'The stories in English', ['The price of food', 'New recipes', 'The names of all the guests'], '"I write the story on the back in English"라고 나와요.'],
  ['Why did Grandma call the box her diary?', 'Each recipe reminded her of a time in her life', ['She wrote the date on the lid', 'She kept it under her bed', 'She did not want anyone else to cook from the cards'], '카드마다 그날의 추억이 있어서 일기와 같다는 말이에요.'],
  ['In this story, "stained" means', 'marked with spots', ['newly printed in color', 'folded in half', 'smelling sweet'], '바로 뒤에 "See the spot?"이라고 했으니 얼룩이 묻었다는 뜻이에요.']]],
['Smarter Than You Think', `Crows do not look very special, but they are among the cleverest birds on Earth. On an island in the South Pacific, crows make tools. They bend twigs into hooks and use them to pull insects out of holes in trees.

In one experiment, a crow was shown a tall tube that was half full of water. A treat was floating inside, too low to reach. The crow dropped in stones, one by one, until the water rose and the treat came within reach of its beak.

Crows also remember human faces. Researchers who wore a certain mask while catching crows were scolded by the birds years later, whenever they wore the same mask. Even crows that had never been caught joined in.`,
 [['What is the passage mostly about?', 'Ways in which crows show intelligence', ['How to catch a crow', 'Why crows are black', 'Islands in the South Pacific'], '도구, 물통 실험, 얼굴 기억이 모두 까마귀가 똑똑하다는 예예요.'],
  ['How did the crow get the treat?', 'It raised the water by dropping stones', ['It pushed the tube over with its strong beak', 'It drank all the water', 'It used a hook'], '돌을 하나씩 넣어 물을 높였어요. 갈고리는 다른 예예요.'],
  ['What does the last sentence suggest?', 'Crows can learn about danger from other crows', ['Masks frighten all birds', 'Crows enjoy meeting people', 'Young crows cannot fly until they see a mask'], '잡힌 적 없는 까마귀도 함께했으니 다른 까마귀에게서 배웠다고 볼 수 있어요.'],
  ['In this passage, "scolded" means', 'made angry sounds at', ['gave food to', 'flew away from', 'hid behind'], '자기들을 잡았던 가면을 보고 화내며 울어 댔다는 뜻이에요.']]],
['The Invisible Ink Club', `The club had four members, one rule, and a bottle of lemon juice. The rule was that every message had to be written in invisible ink. You dipped a brush in the juice, wrote on white paper, and let it dry. Nothing could be seen until the paper was held near a warm lamp. Then the letters turned brown, as if a ghost were writing them.

On Friday, Wen found a blank sheet in her desk. Her heart beat faster. At home she warmed it carefully and waited. Nothing appeared. She turned it over and tried again. Still nothing.

On Monday she asked the others about the secret message. "What message?" said Omar. "I just lent you some paper. You said you had run out."`,
 [['What is funny about the ending?', 'The secret message was only plain paper', ['The lemon juice was too old to make ink', 'The lamp did not work', 'Wen forgot the club rule'], '비밀 편지인 줄 알았는데 빌려준 빈 종이였어요.'],
  ['What makes the invisible writing appear?', 'Heat', ['Water', 'Sunglasses', 'More lemon juice'], '"held near a warm lamp"이면 글자가 갈색이 된다고 했어요.'],
  ['Why did Wen\'s heart beat faster?', 'She thought she had received a secret message', ['She had been running', 'She was afraid of the dark room and of ghosts', 'She had lost her homework'], '빈 종이를 보고 투명 잉크로 쓴 편지라고 생각했어요.'],
  ['In this story, "run out" means', 'had none left', ['went outside', 'moved quickly', 'finished a race'], '종이가 다 떨어졌다는 뜻이에요. 밖으로 뛰어나갔다는 뜻이 아니에요.']]],
['Seeds in the Ice', `On a cold island far north of Norway, a concrete door sticks out of a snowy mountain. Behind it, a long tunnel leads to one of the most important rooms in the world. It is filled with seeds.

Countries send copies of their seeds to this place, called the Svalbard Global Seed Vault. If a war, a disease, or a flood destroys a crop at home, the seeds can be sent back and planted again. The mountain is naturally frozen, so the seeds would stay cold for a long time even if the power failed.

This has already happened. When a seed center in Syria was cut off by war, scientists asked for their seeds back. They planted them in safer countries and later returned new seeds to the mountain.`,
 [['What is the main purpose of the vault?', 'To protect the world\'s crops by keeping spare seeds', ['To sell many kinds of seeds to farmers around the world', 'To grow plants in the snow', 'To study polar bears'], '씨앗 사본을 지켜 두었다가 필요할 때 돌려주는 곳이에요.'],
  ['What happened to the seed center in Syria?', 'It was cut off by war', ['It was frozen', 'It was flooded', 'It moved to Norway'], '"cut off by war"라고 나와요.'],
  ['Why is a frozen mountain a good place for the vault?', 'The seeds stay cold even without electricity', ['Snow helps the seeds to grow much faster', 'It is close to many farms', 'Nobody knows where it is'], '전기가 끊겨도 산이 얼어 있어 씨앗이 오래 차갑게 있어요.'],
  ['In this passage, a "crop" is', 'a plant grown for food', ['a frozen door', 'a type of storm', 'a long tunnel'], '병이나 홍수가 망칠 수 있고 다시 심는 것이니 "농작물"이에요.']]],
['The Understudy', `For six weeks, Grace had learned every line of the play, but the lines were not hers. She was the understudy. If the star became ill, Grace would take her place. The star, Bella, had never been ill in her life.

Grace sat in the dark at every rehearsal and whispered the words. Sometimes she thought it was a waste of time. On opening night, she was helping with costumes when the director rushed in. Bella had no voice. She could not even say hello.

Grace put on the blue coat. Her knees felt like water. Then the curtain rose, and the first line was waiting for her, just where she had left it. Bella sat in the front row that night, and she clapped the loudest of all.`,
 [['What is the theme of the story?', 'Careful preparation pays off when a chance comes', ['Stars are never ill', 'It is always better to work alone than with others', 'Costumes make a play good'], '기회가 없을 것 같아도 준비한 덕분에 해낼 수 있었어요.'],
  ['Why couldn\'t Bella perform?', 'She had lost her voice', ['She forgot her lines', 'She missed the bus', 'She tore her coat'], '"Bella had no voice"라고 나와요.'],
  ['"Her knees felt like water" shows that Grace was', 'very nervous', ['very thirsty', 'swimming', 'standing in the rain'], '무릎에 힘이 빠질 만큼 떨렸다는 비유예요.'],
  ['In this story, an "understudy" is', 'someone ready to replace an actor', ['a student who fails an important test', 'the director of a play', 'a person who sells tickets'], '바로 뒤에 주인공이 아프면 대신한다고 설명해요.']]],
['Three Hearts and Blue Blood', `An octopus may look like a soft bag with arms, but its body is full of surprises. It has three hearts. Two small hearts push blood through the gills, where the blood picks up oxygen. The third, larger heart sends that blood to the rest of the body.

Even the color of its blood is unusual. Human blood is red because it contains iron. Octopus blood contains copper instead, so it looks blue. Copper works well in cold, deep water.

There is one problem. When an octopus swims, its largest heart stops beating. Swimming quickly makes the animal tired. That is why an octopus usually prefers to crawl along the sea floor.`,
 [['What is the passage mostly about?', 'The unusual body of an octopus', ['How octopuses catch their food', 'Why the sea is blue', 'How human hearts work'], '심장 셋, 파란 피처럼 문어 몸의 놀라운 점을 이야기하는 글이에요.'],
  ['Why does octopus blood look blue?', 'It contains copper', ['It contains iron', 'It is mixed with sea water', 'It has no oxygen'], '둘째 문단에 "contains copper instead, so it looks blue"라고 나와요.'],
  ['Why does an octopus most likely crawl more than it swims?', 'Swimming tires it because a heart stops', ['It does not have enough strong arms to swim', 'It is afraid of fish', 'Its blood is too warm'], '헤엄칠 때 가장 큰 심장이 멈추어 쉽게 지친다고 했어요.'],
  ['In this passage, "prefers" means', 'likes one thing better', ['refuses to move at all', 'forgets quickly', 'moves in a circle'], '헤엄치기보다 기어가기를 더 좋아한다는 뜻이에요.']]],
['The Substitute Goalie', `Theo had never played goalie before. But on Saturday morning, the regular goalie called in sick, and the coach looked straight at him. "You have the quickest hands on the team," she said. Theo's stomach turned over.

During the first five minutes of the match, two balls flew past him into the net, and he stared miserably at his shoes. Then Priya, the team captain, jogged over. "Stop watching the ball when it is in the air," she advised. "Watch the kicker's hips, because they tell you where the ball will go."

Theo followed her advice. When he noticed a hip turning, he leaped to the left, and the ball smacked into his gloves. His team still lost, two to one. But on the way home, Theo asked his father, "Can we practice goalie in the yard tomorrow?"`,
 [['What is the story mainly about?', 'A boy who learns to do a new and scary job', ['A team that wins every game', 'A captain who becomes sick', 'A coach who forgets the rules of an important game'], '처음 골키퍼를 맡아 겁이 났지만 배워 가는 이야기예요.'],
  ['What did Priya tell Theo to watch?', 'The hips of the kicker', ['The ball in the air', 'The coach', 'His own shoes'], '프리야가 "Watch the kicker\'s hips"라고 말했어요.'],
  ['How did Theo most likely feel at the end?', 'Eager to get better', ['Angry at Priya', 'Bored with soccer', 'Too scared to play again'], '졌지만 내일 연습하자고 했으니 더 잘하고 싶은 마음이에요.'],
  ['In this story, "regular" means', 'usual', ['very tall', 'brand new', 'careless'], '늘 골키퍼를 하던 친구라는 말이니 "보통 때의"라는 뜻이에요.']]],
['From Tree to Chocolate', `A chocolate bar begins as a seed inside a strange fruit. Cacao trees grow in hot, rainy places near the equator. Their fruits, called pods, grow right out of the trunk. Each pod holds about thirty to forty seeds covered in sweet white pulp.

If you bit into a fresh cacao seed, you would be disappointed. It tastes bitter, not like chocolate at all. Farmers pile the seeds together and cover them for several days. The pile heats up, and the flavor begins to change. Next, the seeds dry in the sun.

At a factory, the seeds are roasted and ground into a thick paste. Finally, sugar and often milk are added. It takes many steps to turn a bitter seed into a sweet treat.`,
 [['What is the main idea of the passage?', 'Making chocolate from seeds takes many steps', ['Eating too much chocolate is bad for your teeth', 'Cacao trees are easy to climb', 'Factories grow their own trees'], '씨앗이 초콜릿이 될 때까지의 여러 단계를 차례로 알려 주는 글이에요.'],
  ['Where do cacao pods grow?', 'Right out of the trunk', ['Under the ground', 'At the tips of the roots', 'On tall grass'], '첫 문단에 "grow right out of the trunk"라고 나와요.'],
  ['What would probably happen if farmers skipped the covered pile?', 'The chocolate flavor would not develop well', ['The seeds would begin to grow into new trees', 'The sugar would melt', 'The pods would grow back'], '덮어 둔 동안 맛이 바뀌기 시작한다고 했으니, 그 단계를 빼면 맛이 제대로 나지 않아요.'],
  ['In this passage, "ground" means', 'crushed into tiny pieces', ['the land under our feet', 'frozen solid', 'painted brown'], '씨앗을 볶은 다음 반죽이 되게 했으니 "갈아서 부순"이라는 뜻이에요. grind의 지난 일 꼴이에요.']]],
['The Clock That Ran Backward', `Mr. Abel's repair shop had a wooden clock that ran backward. Customers laughed at it, and one man even offered to fix it for free, but Mr. Abel only smiled.

One rainy afternoon, Lena asked him why he kept a broken clock on the wall. "It isn't broken," he explained. "My daughter built it when she was ten years old. She put one gear in the wrong way, but she was so proud that I never told her about the mistake."

"Does she know now?" asked Lena.

"She designs enormous clocks for train stations," said Mr. Abel. "When she visited last year, she looked at the wall and laughed until she cried. Then she made me promise never to change it."

Lena looked up at the clock again. Somehow, it seemed to be telling the right time after all.`,
 [['What is the story mostly about?', 'Why a strange clock is special to a father', ['How to repair a clock in a busy train station', 'A man who steals a clock', 'Why rain is bad for clocks'], '거꾸로 가는 시계에 딸과의 추억이 담겨 있다는 이야기예요.'],
  ['Who built the clock?', 'Mr. Abel\'s daughter', ['Lena', 'Mr. Abel', 'A customer'], '아벨 아저씨가 "My daughter built it when she was ten"이라고 말했어요.'],
  ['Why did Mr. Abel most likely not tell his daughter about the mistake?', 'He did not want to spoil her pride', ['He did not notice that the clock was strange', 'He was angry with her', 'He wanted to sell the clock'], '딸이 무척 자랑스러워해서 말하지 않았다고 했어요.'],
  ['In this story, "gear" means', 'a wheel with teeth inside a machine', ['a warm coat that people wear in winter', 'a kind of music', 'a sharp pencil'], '시계 안에 거꾸로 끼운 부품이니 "톱니바퀴"예요.']]],
['Footprints That Last', `In 1969, two astronauts walked on the moon and left footprints in the gray dust. If you could visit today, you would probably still see them. On Earth, a footprint on a beach may disappear in minutes. Why do the ones on the moon last so long?

The answer is that the moon has almost no air. Without air, there is no wind to blow the dust around. There is no rain to wash it away, either. Nothing living crawls across it.

The footprints will not stay forever, however. Tiny rocks from space hit the moon all the time. Very slowly, they wear down the surface. Scientists think the footprints could last for millions of years before they fade.`,
 [['What question does the passage mainly answer?', 'Why footprints on the moon last so long', ['How astronauts breathe when they are in space', 'Who built the first rocket', 'Why beaches are sandy'], '달의 발자국이 오래 남는 까닭을 설명하는 글이에요.'],
  ['What slowly wears down the moon\'s surface?', 'Tiny rocks from space', ['Heavy rain', 'Strong wind', 'Ocean waves'], '셋째 문단에 "Tiny rocks from space hit the moon"이라고 나와요.'],
  ['What would most likely happen if the moon had strong winds?', 'The footprints would be gone by now', ['The footprints would grow deeper', 'The astronauts would return', 'The dust would turn blue'], '바람이 없어서 남아 있다고 했으니, 바람이 불면 사라졌을 거예요.'],
  ['In this passage, "fade" means', 'slowly disappear', ['become louder and louder', 'jump high', 'grow quickly'], '아주 오랜 뒤에 발자국이 없어진다는 말이니 "서서히 사라지다"예요.']]],
['Grandfather\'s Radio', `The old radio had not made a sound in twenty years. Grandfather kept it on the kitchen shelf because Grandmother had loved it. On his birthday, Sora decided to bring it back to life.

She borrowed a library book and opened the wooden case. Inside, a wire had come loose, and dust covered everything like gray snow. Sora cleaned each part with a soft brush. Her uncle helped her connect the wire safely.

That evening, she turned the dial. First there was only a hiss. Then a slow, sweet song drifted into the room. Grandfather put down his spoon. He did not say a word, but he held out his hand, and the two of them danced between the table and the sink.`,
 [['What is the story mainly about?', 'A girl who repairs something precious for her grandfather', ['A family that buys a new radio for the living room shelf', 'A boy who learns to cook', 'A grandfather who hates music'], '소라가 할머니의 추억이 담긴 라디오를 고쳐 드리는 이야기예요.'],
  ['What was wrong inside the radio?', 'A wire had come loose', ['The dial was missing', 'It was full of water', 'A mouse lived in it'], '둘째 문단에 "a wire had come loose"라고 나와요.'],
  ['Why did Grandfather most likely say nothing?', 'He was deeply moved', ['He could not hear the song', 'He was angry about the dust', 'He wanted to finish eating'], '숟가락을 내려놓고 손을 내밀어 춤을 추었으니, 마음이 벅차서 말을 잇지 못한 거예요.'],
  ['In this story, "drifted" means', 'moved slowly and softly', ['crashed with a loud noise', 'stopped at once', 'fell and broke'], '느리고 달콤한 노래가 방으로 흘러들어 왔다는 뜻이에요.']]],
['Termite Towers', `Termites are smaller than your fingernail, yet some kinds build towers taller than a grown person. They use soil, water, and their own spit. When the mixture dries, it becomes almost as hard as brick.

The towers are not just big. They are also clever. Tunnels and tiny holes run through the walls. As the air outside warms and cools, air moves through the tunnels. Stale air goes out, and fresh air comes in. The nest below can stay comfortable without any machine.

Builders have studied these towers closely. In the African city of Harare, one large office building uses a similar idea. It needs much less energy for cooling than other buildings of its size. Sometimes a tiny insect can be a great teacher.`,
 [['What is the main idea of the passage?', 'Termite towers are clever and can teach people', ['Termites are destroying many office buildings', 'Bricks are made by insects', 'Harare is a hot city'], '흰개미 탑의 구조가 뛰어나고, 사람도 거기서 배웠다는 글이에요.'],
  ['What do termites use to build their towers?', 'Soil, water, and spit', ['Wood and glue', 'Sand and leaves', 'Stone and metal'], '첫 문단에 "soil, water, and their own spit"이라고 나와요.'],
  ['Why does the office building in Harare probably cost less to cool?', 'Air moves through it naturally', ['It has no windows', 'It is built under the ground', 'Termites live inside it'], '흰개미 탑처럼 공기가 저절로 드나드는 방식을 써서 에너지가 덜 들어요.'],
  ['In this passage, "stale" means', 'old and not fresh', ['very cold and wet', 'sweet and tasty', 'loud and sudden'], '나가는 공기를 fresh와 반대로 말했으니 "신선하지 않은"이에요.']]],
['The Talent Show Mix-Up', `Backstage, Omar opened his magic case and gasped. Instead of cards and scarves, he found a pair of tap shoes and a yellow hat. Somewhere in the building, a confused dancer was holding all of his magic tricks.

"You are performing in three minutes," whispered the teacher.

Omar examined the hat and the shoes, and a grin spread slowly across his face. On stage, he bowed politely and announced, "Tonight I will make my talent disappear." Then he danced as terribly as he possibly could. He slipped, spun in circles, and tossed the hat into the air, where it sailed over the front row and landed on the principal's head.

The audience roared with laughter. Afterward, a girl hurried up to him with his case. "I had to perform card tricks," she admitted, "and I dropped every single one of them." They decided to be partners the following year.`,
 [['What is the story mainly about?', 'A boy who turns a mistake into a funny show', ['A dancer who wins first prize at a talent show', 'A principal who loses a hat', 'A teacher who cancels a show'], '가방이 바뀐 일을 오히려 재미있는 무대로 만든 이야기예요.'],
  ['What did Omar find in the case?', 'Tap shoes and a yellow hat', ['Cards and scarves', 'A rabbit', 'A drum'], '첫 문단에 "a pair of tap shoes and a yellow hat"이라고 나와요.'],
  ['What can you tell about Omar?', 'He can think quickly when things go wrong', ['He is a dancer who has trained for many years', 'He gives up easily', 'He planned the mix-up'], '3분 만에 새로운 공연을 생각해 냈으니 순발력이 있는 아이예요.'],
  ['In this story, "roared" means', 'laughed very loudly', ['slept deeply', 'walked away', 'whispered'], '관객이 웃음을 터뜨렸다는 말이니 "크게 웃었다"는 뜻이에요.']]],
['Why Onions Make Us Cry', `An onion sitting on the counter never makes anyone cry. The trouble begins when you cut it. An onion is made of tiny cells, like small rooms packed close together. A knife breaks the walls of these rooms, and the chemicals inside mix.

The mixture makes a gas that floats up to your eyes. When the gas touches the water in your eyes, it stings. Your brain quickly sends a message: wash it out! Your eyes make extra tears to protect themselves.

Cooks have a few tricks. A sharp knife breaks fewer cells than a dull one. A cold onion releases less gas, so some cooks put onions in the refrigerator first. Of course, you could also ask somebody else to do the cutting.`,
 [['What is the passage mostly about?', 'How cutting onions causes tears', ['How to grow onions in your garden', 'Why onions taste sweet', 'How to sharpen a knife'], '양파를 썰면 눈물이 나는 까닭과 줄이는 방법을 알려 주는 글이에요.'],
  ['Why do some cooks chill onions first?', 'A cold onion releases less gas', ['A cold onion tastes sweeter', 'It makes the knife sharp', 'It removes the skin'], '셋째 문단에 "A cold onion releases less gas"라고 나와요.'],
  ['Why are the tears actually helpful?', 'They wash the gas out of the eyes', ['They cool the onion', 'They clean the knife', 'They make the brain feel sleepy and calm'], '뇌가 씻어 내라고 신호를 보내서 눈을 지키려고 눈물이 나는 거예요.'],
  ['In this passage, "dull" means', 'not sharp', ['very bright', 'quite heavy', 'freshly washed'], 'sharp와 반대로 쓰였으니 "날이 무딘"이라는 뜻이에요.']]],
['The Map in the Attic', `Behind a stack of old suitcases, Hana and her cousin Ben found a map. It showed their grandparents' farm, with a red X beside the pond. "Treasure!" shouted Ben, and he ran for a shovel.

They dug all afternoon. Finally, the shovel hit something hard. It was a rusty metal box. Inside were a toy soldier, a marble, a school photograph, and a note. "To whoever finds this," it read. "These are my favorite things. I am nine. Please add yours and bury it again. Joseph."

"Joseph is Grandpa," said Hana quietly.

Ben reached into his pocket and took out his lucky coin. Hana untied her blue bracelet. Before dinner, they covered the box with earth and drew a fresh red X on the map.`,
 [['What is the story mainly about?', 'Children who find a box left by their grandfather', ['Cousins who fight over a box of gold coins', 'A farmer who loses his shovel', 'A class trip to a pond'], '할아버지가 아홉 살 때 묻은 상자를 찾아 이어 가는 이야기예요.'],
  ['What did Ben add to the box?', 'His lucky coin', ['A marble', 'A bracelet', 'A toy soldier'], '벤이 주머니에서 "his lucky coin"을 꺼냈어요.'],
  ['Why did they most likely draw a new X?', 'So someone else could find the box later', ['So Grandpa would be angry', 'So they could sell the map for a lot of money', 'So the pond would be safe'], '쪽지의 부탁대로 다음에 찾을 사람을 위해 표시한 거예요.'],
  ['In this story, "bury" means', 'put under the ground', ['throw into water', 'give away', 'break open'], '상자를 흙으로 덮었으니 "땅에 묻다"라는 뜻이에요.']]],
['Sled Dogs to the Rescue', `In the winter of 1925, a dangerous sickness spread through the small town of Nome, Alaska. Children needed medicine quickly, but the nearest supply was hundreds of miles away. Ships could not pass through the ice, and airplanes of that time could not fly safely in such cold.

The town turned to sled dogs. Twenty drivers and about 150 dogs worked as a relay team. Each team raced through snow and darkness, then handed the medicine to the next. In one blizzard, a driver could not see the trail at all. He trusted his lead dog, Balto, to find the way.

The medicine arrived in less than six days. Many lives were saved, and the brave dogs became famous around the world.`,
 [['What is the passage mainly about?', 'How sled dogs helped bring medicine to a town', ['How to train a young puppy to pull a sled', 'Why Alaska has cold winters', 'The history of airplanes'], '썰매 개들이 약을 이어 날라 마을을 구한 실제 이야기예요.'],
  ['How long did it take for the medicine to arrive?', 'Less than six days', ['Exactly one month', 'One afternoon', 'Twenty weeks'], '셋째 문단에 "in less than six days"라고 나와요.'],
  ['Why did the driver most likely trust Balto?', 'The dog could find the trail without seeing it well', ['The dog could carry all of the medicine without any help', 'The dog was the largest', 'The dog had a map'], '눈보라로 사람은 길을 볼 수 없었지만 개는 길을 찾을 수 있었어요.'],
  ['In this passage, "relay" means', 'passing something from one team to the next', ['resting for a long time in a warm place', 'racing against planes', 'hiding from a storm'], '한 팀이 다음 팀에게 약을 넘겨주었으니 "이어달리기"예요.']]],
['Snow Day Soup', `The snow began before breakfast, and by noon the road had completely vanished. The lights flickered twice and went out. In the apartment building on Pine Street, neighbors opened their doors and peered into the dark hallway.

"My stove runs on gas, so it still works," said Mrs. Okafor from the third floor. "Unfortunately, all I have is a pot and an onion."

Daniel's family brought carrots, and the Lees carried up a bag of rice. Mr. Novak, who rarely spoke to anyone, arrived with a whole chicken. Soon the entire stairway smelled wonderful.

They ate by candlelight, sitting on steps and wooden boxes. Mr. Novak told a joke, and it was surprisingly good. When the lights finally came back on at eight o'clock, nobody stood up to leave.`,
 [['What is the story mainly about?', 'Neighbors who grow closer during a snowstorm', ['A family that moves to a new city in the winter', 'A cook who opens a restaurant', 'A man who hates soup'], '정전이 된 날 이웃이 함께 수프를 끓이며 가까워지는 이야기예요.'],
  ['Why could Mrs. Okafor still cook?', 'Her stove ran on gas', ['She had a camping fire', 'Her lights never went out', 'She lived next to a store'], '오카포 아주머니가 "My stove runs on gas"라고 말했어요.'],
  ['What does the last sentence suggest?', 'Everyone was enjoying the time together', ['All the doors in the building were locked', 'Everyone was asleep', 'The soup was not ready'], '불이 들어왔는데도 아무도 일어나지 않았으니 함께 있는 것이 즐거웠던 거예요.'],
  ['In this story, "peered" means', 'looked carefully', ['ran quickly', 'sang softly', 'closed tightly'], '어두운 복도를 살펴보았다는 말이니 "자세히 보다"예요.']]],
['A Forest That Is One Tree', `In the state of Utah stands a forest with about 47,000 trunks. Each trunk has white bark and leaves that shake in the wind. It looks like an ordinary group of trees. In fact, it is a single living thing.

The trees are called quaking aspens. An aspen can send up new trunks from its roots. All the trunks in this forest share one giant root system, and each one is an exact copy of the others. Scientists named it Pando, a Latin word that means "I spread."

Pando is probably thousands of years old, but it is now in danger. Deer and cattle eat the young shoots before they can grow. People have built fences around some parts to give the new trunks a chance.`,
 [['What is the most surprising fact in the passage?', 'A whole forest is really one living thing', ['Trees have white bark', 'Deer and cattle like to eat young plants', 'Utah is a state'], '4만 7천 그루로 보이는 숲이 사실은 하나의 생명이라는 것이 글의 중심이에요.'],
  ['What connects all the trunks?', 'One giant root system', ['A long fence', 'A river', 'Their leaves'], '둘째 문단에 "share one giant root system"이라고 나와요.'],
  ['Why were the fences most likely built?', 'To keep animals from eating the young shoots', ['To stop the wind', 'To keep the roots warm during the long winter', 'To sell tickets'], '사슴과 소가 새싹을 먹어서 위험하다고 했으니 막으려고 친 거예요.'],
  ['In this passage, "shoots" means', 'new young plants', ['fires from a gun', 'loud noises', 'kinds of deer'], '사슴이 먹는 어린 것이니 "새싹, 새 줄기"라는 뜻이에요.']]],
['The Quiet Drummer', `Nobody expected Lily to choose the drums. She spoke so softly that her teachers often asked her to repeat herself. "Are you certain you wouldn't prefer the flute?" asked the band teacher.

"I'm certain," whispered Lily.

For weeks she practiced on pillows so that she would not disturb her neighbors. At the spring concert, the band began the final march. Halfway through, the electricity failed, and the speakers suddenly went silent. The singers stopped, and the younger children looked around in confusion.

Then came a steady beat from the back of the stage. Lily kept playing in the dark as if nothing had happened. One by one, the trumpets joined her, and then the flutes, until the march reached its very last note.

After that evening, no one asked Lily to speak up. They simply leaned in to listen.`,
 [['What is the main message of the story?', 'A quiet person can be strong and lead others', ['Drums are much easier to play than flutes', 'Concerts should be held outside', 'Teachers are always right'], '조용한 릴리가 어둠 속에서 모두를 이끌었다는 이야기예요.'],
  ['How did Lily practice without bothering the neighbors?', 'She played on pillows', ['She played at school at night', 'She used a flute', 'She stopped for weeks'], '둘째 부분에 "she practiced on pillows"라고 나와요.'],
  ['Why could the band finish the march?', 'Lily\'s steady beat guided them', ['The lights came back quickly', 'The teacher sang the song', 'The singers started again'], '릴리가 어둠 속에서도 박자를 지켜서 악기들이 하나씩 따라올 수 있었어요.'],
  ['In this story, "steady" means', 'even and not changing', ['very sad', 'hard to hear', 'too fast'], '흔들리지 않고 이어지는 박자이니 "고른, 한결같은"이라는 뜻이에요.']]],
['Messages in Knots', `Five hundred years ago, the Inca people ruled a huge empire in the mountains of South America. They built roads, bridges, and storehouses. Yet they did not write with letters as we do. How did they keep track of everything?

They used knots. A quipu was a thick cord with many colored strings hanging from it. The kind of knot and its place on the string stood for a number. With a quipu, an official could record how much corn was stored or how many people lived in a village.

Runners carried quipus along the mountain roads from city to city. Today, experts can read many of the numbers. Some believe that quipus also told stories, but that puzzle has not been solved yet.`,
 [['What is the passage mainly about?', 'How the Inca recorded information with knots', ['How to tie your shoes', 'Why the Inca built long bridges in the mountains', 'How corn is stored today'], '글자 대신 매듭으로 수를 적은 잉카 사람들의 방법을 알려 주는 글이에요.'],
  ['What did the knots stand for?', 'Numbers', ['Names of kings', 'Kinds of weather', 'Musical notes'], '둘째 문단에 매듭이 "stood for a number"라고 나와요.'],
  ['What can you tell about quipus from the last paragraph?', 'We do not understand everything about them yet', ['They were all destroyed', 'They were used only by children who were learning to count', 'They are easy for anyone to read'], '이야기도 담겼는지는 아직 풀리지 않은 수수께끼라고 했어요.'],
  ['In this passage, "official" means', 'a person who works for the government', ['a kind of rope', 'a young person who runs along mountain roads', 'a mountain road'], '곡식과 사람 수를 기록하는 사람이니 "관리"라는 뜻이에요.']]],
['The Robot That Would Not Turn Left', `The robot fair was only an hour away, and Team Spark had discovered a serious problem. Their robot, Biscuit, could travel forward, backward, and to the right, but it absolutely refused to turn left.

"We need a new motor," groaned Felix.

"There is no time to find one," said Amira, drawing a square on a paper napkin. "What if Biscuit never needs to turn left? Three right turns point you in the same direction as one left turn."

Felix studied the napkin, and then he began to type. Together they changed the program line by line. At the fair, Biscuit rolled toward the first corner, turned right three times, and continued on its way. The crowd giggled, but the robot finished the entire maze.

One judge wrote a single sentence on the score sheet: "The best engineers use what they have."`,
 [['What is the main idea of the story?', 'A creative idea can solve a hard problem', ['Robots are too expensive', 'New motors are always better than old ones', 'Judges do not like robots'], '고장 난 부분을 고치지 못해도 생각을 바꾸어 문제를 푼 이야기예요.'],
  ['How did Biscuit make a left turn?', 'It turned right three times', ['It went backward', 'It jumped over the wall', 'It got a new motor'], '아미라의 생각대로 오른쪽으로 세 번 돌았어요.'],
  ['What did the judge most likely think of the team?', 'They were smart and practical', ['They broke the rules', 'They were too slow to win anything', 'They should buy more parts'], '가진 것을 잘 쓰는 것이 가장 좋은 기술자라고 적었으니 칭찬이에요.'],
  ['In this story, "groaned" means', 'made a low, unhappy sound', ['laughed in a loud and happy way', 'ran away', 'drew a picture'], '시간이 없는데 부품이 필요하다며 괴로워하는 소리이니 "끙 하고 앓는 소리를 내다"예요.']]],
['Seeing with Sound', `Most bats hunt at night, when it is too dark to see a tiny mosquito. They do not need bright light, because they can find things with sound.

A flying bat makes high squeaks, often too high for human ears. The sound travels out, hits an object, and bounces back as an echo. The bat listens to the echo. If it returns quickly, the object is near. If it returns slowly, the object is far away. The bat can even tell the size of an insect and which way it is moving.

This skill is called echolocation. Dolphins use it under water, too. Some blind people have also learned to click their tongues and listen for echoes, so they can notice walls, trees, and parked cars.`,
 [['What is the passage mostly about?', 'How animals and people use echoes to find things', ['Why mosquitoes bite at night', 'How dolphins and bats learn to talk to each other', 'Why caves are dark'], '소리의 메아리로 물건을 알아내는 방법을 설명하는 글이에요.'],
  ['What does a quick echo tell a bat?', 'The object is near', ['The object is far away', 'The object is food', 'The object is asleep'], '둘째 문단에 "If it returns quickly, the object is near"라고 나와요.'],
  ['Why would a completely silent bat have trouble hunting?', 'It would have no echoes to hear', ['It would fly too fast', 'Small insects would be able to see it', 'It would fall asleep'], '소리를 내야 메아리가 돌아오니, 소리가 없으면 찾을 수 없어요.'],
  ['In this passage, "bounces" means', 'hits something and comes back', ['melts away', 'grows larger', 'stays still'], '소리가 물체에 부딪혀 돌아온다는 뜻이에요.']]],
['Lost Cat, Found Friend', `The poster on the lamppost said LOST CAT above a drawing of an orange cat wearing a green collar. Yuna stopped in surprise. She had seen that cat an hour ago, asleep on the library steps.

She had moved to town only last week, and calling a stranger made her nervous. Still, she took a deep breath and dialed the number. Ten minutes later, a boy on a red bicycle skidded to a stop beside her. "Pickle!" he cried. The cat opened one eye and yawned.

"He escapes every Tuesday," explained the boy, whose name was Sam. "I think he enjoys visiting the library."

"So do I," said Yuna.

Sam thought for a moment. "Then let's meet here next Tuesday," he suggested. "Pickle will probably bring me here anyway."`,
 [['What is the story mainly about?', 'A new girl who makes a friend by helping', ['A cat who learns to read', 'A boy who loses his new red bicycle in town', 'A library that closes early'], '이사 온 유나가 고양이를 찾아 주며 친구를 사귀는 이야기예요.'],
  ['Where was the cat?', 'On the library steps', ['Under a lamppost', 'On a red bicycle', 'In Sam\'s house'], '첫 문단에 "asleep on the library steps"라고 나와요.'],
  ['Why was it brave of Yuna to call?', 'Talking to strangers made her nervous', ['She was afraid of cats with green collars', 'Her phone was broken', 'She did not like Sam'], '새로 이사 와서 모르는 사람에게 전화하기가 떨렸다고 했어요.'],
  ['In this story, "skidded" means', 'slid while stopping', ['flew into the sky', 'walked backward', 'fell asleep'], '자전거가 미끄러지듯 멈췄다는 뜻이에요.']]],
['Reading with Fingertips', `Louis Braille was born in a small French town in 1809. When he was three, he hurt his eye in his father's workshop. An infection spread, and he lost his sight completely.

At a school for blind children in Paris, Louis loved to learn. But the books there used huge raised letters. They were heavy and slow to read. Then he heard about a code of raised dots that was made for soldiers, so they could read in the dark. It was clever but too complicated.

Louis worked to make it simpler. By the age of fifteen, he had created a system that used only six dots for each letter. A fingertip could cover a whole letter at once. Today, people all over the world read and write in braille.`,
 [['What is the passage mainly about?', 'How a young man invented a way for blind people to read', ['How soldiers learned to send secret messages during a war', 'Why old books are heavy', 'How schools in Paris began'], '루이 브라유가 점자를 만든 과정을 알려 주는 글이에요.'],
  ['How many dots are used for each letter?', 'Six', ['Three', 'Fifteen', 'Twelve'], '셋째 문단에 "only six dots for each letter"라고 나와요.'],
  ['Why was the new system faster to read?', 'One fingertip could feel a whole letter at once', ['The letters were larger and much easier to see', 'The books had more pictures', 'It was written in French'], '손끝 하나로 글자 하나를 한 번에 느낄 수 있어서 빨라졌어요.'],
  ['In this passage, "complicated" means', 'difficult to understand', ['easy to carry', 'cheap to buy', 'painted in color'], '루이가 더 simple하게 만들었다고 했으니 반대말인 "복잡한"이에요.']]],
['The Tide Pool Rule', `At low tide, the rocks along the beach held dozens of tiny pools. Marcus knelt beside one of them and discovered a purple sea star. "I'm taking it home," he announced, and he lowered it into his bucket.

His aunt, who studied the ocean for a living, did not scold him. "Watch the bucket for a while," she suggested, handing him a sandwich.

Marcus watched. In the pool, the sea star had been creeping along the rock, but in the bucket it curled its arms and hardly moved. The water was growing warm in the sun.

Before he had finished half of his sandwich, he carried the bucket back and set the sea star gently where he had found it. "I think I'll draw it instead," he said. His aunt was already holding out a pencil.`,
 [['What does Marcus learn in the story?', 'Wild animals are better off in their own home', ['Sea stars make very good pets for children', 'Sandwiches taste better outside', 'Buckets keep water cold'], '양동이 속에서 힘없어진 불가사리를 보고 제자리에 돌려보낸 이야기예요.'],
  ['What happened to the water in the bucket?', 'It grew warm in the sun', ['It turned purple', 'It froze', 'It spilled on the rocks'], '셋째 문단에 "The water was growing warm in the sun"이라고 나와요.'],
  ['Why did his aunt most likely not scold him?', 'She wanted him to discover the answer himself', ['She did not see the bucket', 'She wanted to keep the sea star', 'She was too busy eating her lunch to notice him'], '혼내지 않고 지켜보라고 한 것은 스스로 깨닫게 하려는 거예요.'],
  ['In this story, "creeping" means', 'moving slowly and quietly', ['shining brightly in the sun', 'breathing loudly', 'jumping high'], '불가사리가 바위를 따라 천천히 움직이는 모습이에요.']]],
['The Coldest Desert', `When you hear the word desert, you may picture hot sand and camels. But the largest desert in the world is covered with ice. It is Antarctica.

Scientists do not decide what a desert is by its heat. They look at how much rain or snow falls. A desert is a place that gets very little of either. The middle of Antarctica receives only a few inches of snow in a year. That is drier than many parts of the Sahara.

Then why is there so much ice? The air is so cold that the snow almost never melts. Year after year, thin layers pile up and press together. Over millions of years, they have formed a sheet of ice more than a mile thick.`,
 [['What is the main idea of the passage?', 'A desert is defined by dryness, not heat', ['Camels can live on ice', 'The Sahara is slowly growing colder every year', 'Ice melts quickly in Antarctica'], '사막은 더위가 아니라 비나 눈이 적게 오는 것으로 정한다는 글이에요.'],
  ['What do scientists look at to decide if a place is a desert?', 'How much rain or snow falls', ['How hot the sand is', 'How many animals live there', 'How thick the ice is'], '둘째 문단에 "how much rain or snow falls"라고 나와요.'],
  ['What would happen to the ice if the snow melted every summer?', 'It would not grow so thick', ['It would turn to sand', 'It would become even thicker', 'It would attract camels'], '녹지 않고 쌓여서 두꺼워졌으니, 해마다 녹으면 그렇게 두껍지 못해요.'],
  ['In this passage, "layers" means', 'flat sheets, one on top of another', ['large holes that are full of water', 'warm winds', 'long rivers'], '해마다 얇게 쌓여 눌린 것이니 "겹, 층"이라는 뜻이에요.']]],
['The Bakery at Five in the Morning', `Iris begged her mother to let her help at the bakery for one day. "We start at five," her mother warned.

At five o'clock the sky was still black. Iris measured flour until her arms were white to the elbows. She burned a tray of rolls, and she cried a little behind the refrigerator. Her mother gave her a fresh tray and said only, "Turn them sooner this time."

At seven, the first customer came in, an old man in a blue cap. He bit into one of Iris's rolls and closed his eyes. "Just like always," he said.

Iris stood up straighter. All morning she had thought about how tired she was. Now she thought about her mother, who had done this every day for eleven years.`,
 [['What does Iris understand by the end?', 'How hard her mother works each day', ['Why good bread is so expensive to buy', 'How to drive to the bakery', 'Why the man wears a cap'], '하루 일해 보고, 11년 동안 날마다 일한 엄마를 생각하게 된 이야기예요.'],
  ['What went wrong while Iris was helping?', 'She burned a tray of rolls', ['She dropped the flour', 'She broke the oven', 'She forgot to wake up'], '둘째 문단에 "She burned a tray of rolls"라고 나와요.'],
  ['Why did the man\'s words make Iris proud?', 'Her rolls were as good as her mother\'s', ['He gave her money', 'He was a famous cook', 'He said that they were much too sweet for him'], '"늘 먹던 그 맛"이라고 했으니 엄마의 빵만큼 맛있다는 말이에요.'],
  ['In this story, "begged" means', 'asked with strong feeling', ['refused politely', 'forgot completely', 'answered quickly'], '돕게 해 달라고 간절히 부탁했다는 뜻이에요.']]],
['The Long Trip of the Monarch', `Every fall, millions of orange and black butterflies leave Canada and the northern United States. They are monarchs, and they are heading for a few mountain forests in Mexico. Some travel as far as 3,000 miles. Each one weighs less than a paper clip.

In Mexico, they rest in trees all winter. So many gather on one branch that it may bend under their weight. In spring, they start north again, but no single butterfly finishes the whole trip back. They lay eggs along the way and die. Their children fly farther, and then their grandchildren.

The butterflies that return to Mexico the next fall have never been there before. Scientists think they use the sun to find their way, but much is still a mystery.`,
 [['What is the passage mainly about?', 'The amazing journey of monarch butterflies', ['How to catch butterflies without hurting them', 'The weather in Canada', 'Why trees lose branches'], '제왕나비가 해마다 먼 길을 오가는 여행을 설명하는 글이에요.'],
  ['Where do the monarchs spend the winter?', 'In mountain forests in Mexico', ['In northern Canada', 'On the ocean', 'In city parks'], '멕시코의 산속 숲에서 겨울을 쉰다고 나와요.'],
  ['Why is it surprising that the butterflies find Mexico?', 'They have never been there before', ['They cannot see the colors of the trees', 'They travel by ship', 'They are too heavy to fly'], '돌아가는 나비들은 한 번도 가 본 적이 없다고 했어요.'],
  ['In this passage, "gather" means', 'come together in one place', ['fly apart in many directions', 'eat quickly', 'change color'], '많은 나비가 한 가지에 모여 가지가 휠 정도이니 "모이다"예요.']]],
['One Vote', `Room 12 had to choose a class pet. Half of the students wanted a hamster, and the other half wanted a fish. Every vote ended in a tie, twelve to twelve, because Noah had not decided yet.

Suddenly everyone was remarkably kind to Noah. The hamster supporters offered him cookies, and the fish supporters saved him a seat at lunch. Noah enjoyed the attention for one day, but by the second day it felt uncomfortable.

On Friday, he stood up in front of the class. "I am not voting because of the cookies or the seat," he explained. "I read about both animals. Our classroom is noisy during the day, which is exactly when hamsters need to sleep. A fish will not mind the noise." Then he dropped his vote into the box.

The hamster supporters were disappointed, but they nodded. Nobody could say that his decision was unfair.`,
 [['What is the main lesson of the story?', 'A good decision is based on reasons, not gifts', ['Hamsters are always better class pets than fish', 'You should never vote', 'Cookies make people kind'], '노아는 선물이 아니라 알아본 사실을 보고 정했어요.'],
  ['How did every vote end before Noah voted?', 'In a tie', ['With the hamster winning', 'With the fish winning', 'With a fight'], '첫 문단에 "Every vote ended in a tie"라고 나와요.'],
  ['Why did the hamster fans accept the result?', 'Noah explained a fair reason', ['They were given a hamster, too', 'They changed the votes', 'They did not hear him'], '까닭을 분명히 말해서 아무도 불공평하다고 할 수 없었어요.'],
  ['In this story, "tie" means', 'an equal score', ['a piece of clothing', 'a loud noise', 'a small pet'], '12 대 12로 같았으니 "동점"이라는 뜻이에요.']]]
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
bun|🍔|햄버거 빵|bus,run,ban
cab|🚕|택시|cub,cob,cap
rat|🐀|쥐|rut,ran,rot
ram|🐏|숫양|rim,ran,rum
nap|😴|낮잠|nip,tap,nab
sad|😢|슬픈|sat,sod,sap
mad|😠|화난|mud,mat,mid
tag|🏷️|꼬리표|tug,tap,wag
gas|⛽|기름|gap,gag,gab
sax|🎷|색소폰|six,sap,sad
yam|🍠|고구마|yum,yak,yap
jet|✈️|제트기|jot,get,let
net|🥅|그물|not,nut,ten
gem|💎|보석|gum,get,gel
wet|💦|젖은|wit,web,let
lip|👄|입술|lap,lit,lid
bin|🗑️|쓰레기통|ban,bun,bit
tin|🥫|깡통|tan,ten,tip
win|🏆|이기다|won,wig,wit
dig|⛏️|파다|dog,dug,dip
kit|🧰|공구 상자|kid,cut,kin
pot|🍲|냄비|pet,pit,pod
hot|🥵|더운|hat,hit,hop
rod|🎣|낚싯대|red,rid,rot
cob|🌽|옥수수|cab,cub,cot
tub|🛁|욕조|tab,tug,tip
hug|🤗|껴안다|hog,hut,bug
cut|✂️|자르다|cat,cot,cup
run|🏃|달리다|ran,rug,rut
bud|🌱|새싹|bad,bed,but
mom|👩|엄마|mop,mob,mud`.split('\n').map(l => { const [w, e, k, o] = l.split('|'); return [w, e, k, o.split(',')]; });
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
/* 시우 쉬운 영어(2027-01-02, 미국 3학년 안팎). 글 대신 문장 하나씩.
   문장: 영어|뜻|틀린 뜻 둘|물음|정답|오답 셋|풀이 */
const SENT = `Tom lost his hat on the bus this morning.|톰은 오늘 아침 버스에서 모자를 잃어버렸다.|톰은 오늘 아침 버스에서 모자를 찾았다.|톰은 어제저녁 버스에서 가방을 잃어버렸다.|What did Tom lose?|His hat|His bag|His bus ticket|His phone|lost his hat은 "모자를 잃어버렸다"예요.
The cat is hiding under the bed because it is afraid of thunder.|고양이는 천둥이 무서워서 침대 밑에 숨어 있다.|고양이는 졸려서 침대 위에 누워 있다.|고양이는 개가 무서워서 문 뒤에 숨어 있다.|Why is the cat hiding?|It is afraid of thunder.|It wants to sleep all day.|It is hungry.|It is playing with a dog.|because 뒤에 까닭이 나와요. afraid of thunder는 "천둥을 무서워하는"이에요.
Anna puts on her boots before she goes out in the snow.|애나는 눈 속으로 나가기 전에 장화를 신는다.|애나는 눈 속에 나갔다 와서 장화를 벗는다.|애나는 비가 오면 우산을 들고 나간다.|What does Anna do first?|She puts on her boots.|She goes out in the snow.|She makes a big snowman.|She takes a bath.|before는 "~하기 전에"예요. 장화를 먼저 신고 그다음에 나가요.
My grandfather grows tomatoes and beans in his garden.|할아버지는 텃밭에서 토마토와 콩을 기르신다.|할아버지는 시장에서 토마토와 콩을 파신다.|할아버지는 텃밭에서 당근과 감자를 기르신다.|Where do the tomatoes grow?|In a garden|In a kitchen|At the big market|On a farm far away|in his garden은 "그의 텃밭에서"예요.
The library closes at six, so we have to hurry.|도서관이 여섯 시에 닫으니 우리는 서둘러야 한다.|도서관이 여섯 시에 여니 우리는 기다려야 한다.|도서관이 오늘 닫아서 우리는 집에 있어야 한다.|Why do they have to hurry?|The library closes soon.|The library is very far from here.|It is raining.|They are late for school.|so 앞에 까닭이 있어요. 여섯 시에 닫아서 서두르는 거예요.
Ben gave half of his sandwich to his little brother.|벤은 샌드위치 반쪽을 남동생에게 주었다.|벤은 남동생에게서 샌드위치 반쪽을 받았다.|벤은 샌드위치를 혼자 다 먹었다.|Who got half of the sandwich?|Ben's little brother|Ben's best friend at school|Ben's mother|Ben's dog|gave A to B는 "A를 B에게 주었다"예요.
The baby birds opened their mouths when their mother came back.|어미가 돌아오자 아기 새들은 입을 벌렸다.|어미가 떠나자 아기 새들은 잠이 들었다.|아기 새들은 입을 벌리고 어미를 찾아 날아갔다.|When did the baby birds open their mouths?|When their mother came back|When the sun went down|When it started to rain hard|When they heard a cat|when은 "~할 때"예요. 어미가 돌아왔을 때 입을 벌렸어요.
It was so cold that the lake turned to ice.|너무 추워서 호수가 얼음이 되었다.|날이 따뜻해서 호수의 얼음이 녹았다.|너무 추워서 우리는 호수에 가지 않았다.|What happened to the lake?|It froze.|It dried up in the hot sun.|It became warm.|It was full of fish.|so ~ that은 "너무 ~해서 ~했다"예요. turned to ice는 froze(얼었다)와 같은 뜻이에요.
Lucy reads a book to her sister every night.|루시는 밤마다 여동생에게 책을 읽어 준다.|루시는 아침마다 여동생과 책을 산다.|루시의 여동생은 밤마다 혼자 책을 읽는다.|How often does Lucy read to her sister?|Every night|Once a week|Every morning before school|Only on Sundays|every night은 "밤마다"예요.
The red kite flew higher than the blue one.|빨간 연이 파란 연보다 더 높이 날았다.|파란 연이 빨간 연보다 더 높이 날았다.|빨간 연과 파란 연이 똑같이 높이 날았다.|Which kite was lower?|The blue kite|The red kite|Both kites were the same.|The green kite|빨간 연이 더 높았으니 더 낮은 것은 파란 연이에요.
Please turn off the light when you leave the room.|방에서 나갈 때 불을 꺼 주세요.|방에 들어올 때 불을 켜 주세요.|방에서 나갈 때 문을 닫아 주세요.|What should you do when you leave?|Turn off the light|Open all the windows|Close your book|Turn on the light|turn off는 "끄다", turn on은 "켜다"예요.
Jack was tired, but he finished his homework.|잭은 피곤했지만 숙제를 끝냈다.|잭은 피곤해서 숙제를 끝내지 못했다.|잭은 숙제를 끝내서 기분이 좋았다.|Did Jack finish his homework?|Yes, he did.|No, he was too tired to do it.|No, he forgot.|No, he lost it.|but은 "하지만"이에요. 피곤했지만 숙제를 끝냈어요.
The farmer wakes up early to feed his cows.|농부는 소에게 먹이를 주려고 일찍 일어난다.|농부는 소를 팔려고 일찍 일어난다.|농부는 소에게 먹이를 준 뒤 일찍 잔다.|Why does the farmer wake up early?|To feed his cows|To go to the city market|To catch a bus|To ride his horse|to feed는 "먹이를 주려고"예요.
There are more apples than oranges in the basket.|바구니에는 오렌지보다 사과가 더 많다.|바구니에는 사과보다 오렌지가 더 많다.|바구니에는 사과와 오렌지가 똑같이 있다.|Which fruit are there fewer of?|Oranges|Apples|Bananas|They are the same.|사과가 더 많으니 더 적은 것은 오렌지예요.
The children wore warm coats because the wind was strong.|바람이 세서 아이들은 따뜻한 외투를 입었다.|날이 더워서 아이들은 외투를 벗었다.|비가 많이 와서 아이들은 비옷을 입었다.|What was the weather like?|Windy|Hot and sunny|Very quiet|Warm and dry|the wind was strong은 "바람이 셌다"니까 Windy예요.
Emma saved her money for three months to buy a bike.|에마는 자전거를 사려고 석 달 동안 돈을 모았다.|에마는 석 달 전에 산 자전거를 팔았다.|에마는 자전거를 사느라 사흘 만에 돈을 다 썼다.|What did Emma want?|A bike|A new pair of shoes|A pet|A trip to the sea|to buy a bike는 "자전거를 사려고"예요.
After lunch, we washed the dishes and cleaned the table.|점심을 먹고 나서 우리는 설거지를 하고 식탁을 닦았다.|점심을 먹기 전에 우리는 손을 씻고 식탁을 닦았다.|점심을 먹고 나서 우리는 밖에 나가 놀았다.|When did they wash the dishes?|After lunch|Before lunch|After dinner|Early in the morning|after lunch는 "점심을 먹고 나서"예요.
The little boat moved slowly across the quiet lake.|작은 배가 고요한 호수를 천천히 건너갔다.|작은 배가 거친 바다를 빠르게 건너갔다.|큰 배가 고요한 호수에 멈추어 있었다.|How did the boat move?|Slowly|Very fast|In a big circle|It did not move.|slowly는 "천천히"예요.
Mr. Lee forgot his umbrella, so he got wet in the rain.|이 선생님은 우산을 깜빡해서 비에 젖었다.|이 선생님은 우산이 있어서 비에 젖지 않았다.|이 선생님은 비가 와서 집에 머물렀다.|Why did Mr. Lee get wet?|He did not have an umbrella.|He fell into a deep river.|He washed his car.|He went swimming.|forgot은 forget(잊다)의 지난 일 모양이에요. 우산이 없어서 젖었어요.
Mia's dog can open the door with its nose.|미아의 개는 코로 문을 열 수 있다.|미아의 개는 발로 문을 닫을 수 있다.|미아는 개를 위해 문을 열어 준다.|What does the dog use to open the door?|Its nose|Its tail|Its front feet|Its teeth|with its nose는 "코로"예요.
We could not see the moon last night because of the clouds.|어젯밤에는 구름 때문에 달을 볼 수 없었다.|어젯밤에는 구름이 없어서 달이 잘 보였다.|어젯밤에는 비 때문에 밖에 나갈 수 없었다.|What was in front of the moon?|Clouds|A tall building|A plane|Many birds|because of the clouds는 "구름 때문에"예요.
The boy who is holding the ball is my cousin.|공을 들고 있는 소년은 내 사촌이다.|내 사촌은 소년에게 공을 던졌다.|공을 들고 있는 소년은 내 친구이다.|Who is holding the ball?|The speaker's cousin|The speaker's teacher|The speaker|The speaker's little sister|who is holding the ball이 the boy를 설명해요. 그 소년이 내 사촌이에요.
Sam wanted to play outside, but it was raining.|샘은 밖에서 놀고 싶었지만 비가 오고 있었다.|샘은 비가 오고 있었지만 밖에 나가서 놀았다.|샘은 비가 와서 밖에서 놀기 싫었다.|What did Sam want to do?|Play outside|Stay at home and read|Watch the rain|Go to bed|wanted to play outside는 "밖에서 놀고 싶었다"예요.
The store sells fresh bread, but it does not sell milk.|그 가게는 갓 구운 빵은 팔지만 우유는 팔지 않는다.|그 가게는 우유는 팔지만 빵은 팔지 않는다.|그 가게는 갓 구운 빵과 우유를 모두 팔고 있다.|What can you buy at the store?|Bread|Milk|Bread and milk|Milk and cheese|does not sell milk는 "우유는 팔지 않는다"예요. 빵만 살 수 있어요.
Dad cut the pizza into eight pieces, and we ate all of them.|아빠가 피자를 여덟 조각으로 잘랐고 우리는 모두 먹었다.|아빠가 피자 여덟 판을 샀고 우리는 조금 먹었다.|아빠가 피자를 여덟 조각으로 잘랐고 우리는 한 조각을 남겼다.|How many pieces were left?|None|One|Four|All eight of them|ate all of them은 "모두 먹었다"니까 남은 것이 없어요.
The turtle is slow on land, but it swims very fast.|거북은 땅에서는 느리지만 헤엄은 아주 빠르다.|거북은 땅에서도 물에서도 느리다.|거북은 땅에서는 빠르지만 헤엄은 못 친다.|Where is the turtle fast?|In the water|On the land|In the tall grass|Up in a tree|swims very fast는 "아주 빨리 헤엄친다"니까 물속에서 빨라요.
Nina looked in every room, but she could not find her shoes.|니나는 모든 방을 살펴보았지만 신발을 찾을 수 없었다.|니나는 모든 방을 살펴보고 나서 신발을 찾을 수 있었다.|니나는 모든 방을 청소하고 신발을 신었다.|What was Nina looking for?|Her shoes|Her room key|Her cat|Her sister|find her shoes는 "신발을 찾다"예요.
The teacher smiled when she saw our picture on the wall.|선생님은 벽에 걸린 우리 그림을 보고 미소를 지으셨다.|선생님은 우리 그림을 벽에 거셨다.|선생님은 벽에 우리가 낙서한 것을 보고 화를 내셨다.|How did the teacher feel?|Happy|Angry|Very sleepy|Afraid|smiled는 "미소를 지었다"니까 기분이 좋은 거예요.
If you are thirsty, there is cold water in the kitchen.|목이 마르면 부엌에 차가운 물이 있다.|배가 고프면 부엌에 따뜻한 빵이 있다.|목이 마르면 밖에 나가서 물을 사야 한다.|Who needs the water?|Someone who is thirsty|Someone who is very sleepy|Someone who is cold|Someone who is late|thirsty는 "목마른"이에요. if는 "~라면"이에요.
The train was late, so we waited for twenty minutes.|기차가 늦어서 우리는 이십 분 동안 기다렸다.|우리가 늦어서 기차를 놓쳤다.|기차가 일찍 와서 우리는 이십 분 먼저 도착했다.|Why did they wait?|The train was late.|They came on the wrong day.|They lost a bag.|The train was full.|so 앞에 까닭이 있어요. 기차가 늦어서 기다린 거예요.
Leo practices the piano for an hour every day after school.|리오는 날마다 학교가 끝난 뒤 한 시간씩 피아노를 연습한다.|리오는 날마다 학교에 가기 전에 피아노를 연습한다.|리오는 일주일에 한 번 학교가 끝난 뒤 피아노를 배운다.|How long does Leo practice each day?|One hour|Ten minutes|The whole afternoon|Two hours|for an hour는 "한 시간 동안"이에요.
The old man told us a funny story about a talking fish.|할아버지는 우리에게 말하는 물고기의 웃긴 이야기를 해 주셨다.|할아버지는 우리에게 물고기 잡는 법을 가르쳐 주셨다.|우리는 할아버지께 말하는 물고기의 슬픈 이야기를 해 드렸다.|What was special about the fish?|It could talk.|It was as big as a house.|It could fly.|It was made of gold.|a talking fish는 "말하는 물고기"예요.
Kate is the tallest girl in her class.|케이트는 반에서 키가 가장 큰 여자아이다.|케이트는 반에서 키가 가장 작은 여자아이다.|케이트는 반에서 달리기가 가장 빠르다.|Which one is true?|No girl in the class is taller than Kate.|Two girls are taller than Kate.|Kate is short.|Kate is the oldest girl.|the tallest는 "가장 키가 큰"이에요. 더 큰 여자아이는 없어요.
Bees visit flowers to get food, and they make honey from it.|벌은 먹이를 얻으려고 꽃을 찾아가고, 그것으로 꿀을 만든다.|벌은 꿀을 먹으려고 꽃 속에 집을 짓는다.|벌은 먹이를 얻으려고 나무를 찾아가고, 꽃은 피해 다닌다.|Why do bees visit flowers?|To get food|To sleep at night|To hide from birds|To find water to drink|to get food는 "먹이를 얻으려고"예요.
The bridge was broken, so the bus took another road.|다리가 부서져서 버스는 다른 길로 갔다.|버스가 고장 나서 사람들은 다리를 걸어서 건넜다.|다리를 다 고쳐서 버스가 다리를 건넜다.|What did the bus do?|It went a different way.|It went over the bridge.|It stopped and waited all day.|It went back home.|took another road는 "다른 길로 갔다"예요.
I called Jenny twice, but nobody answered the phone.|나는 제니에게 두 번 전화했지만 아무도 받지 않았다.|제니가 나에게 두 번 전화했지만 나는 받지 않았다.|나는 제니에게 전화해서 오래 이야기했다.|How many times did the speaker call?|Two times|One time|Three times|No one knows.|twice는 "두 번"이에요.
The rabbit ran into its hole when it heard the dog.|토끼는 개 소리를 듣고 굴속으로 뛰어 들어갔다.|토끼는 개를 보려고 굴에서 뛰어나왔다.|개는 토끼 소리를 듣고 굴속으로 따라 들어갔다.|Why did the rabbit run?|It heard the dog.|It wanted to find a carrot.|It was cold.|It saw its friend.|when it heard the dog은 "개 소리를 들었을 때"예요.
My sister likes to draw, and I like to build things.|언니는 그리기를 좋아하고 나는 만들기를 좋아한다.|언니와 나는 둘 다 그리기를 좋아한다.|언니는 만들기를 좋아하고 나는 그리기를 좋아한다.|What does the speaker like to do?|Build things|Draw pictures|Sing and dance|Read books|말하는 사람은 I예요. I like to build things라고 했어요.
The soup was too hot to eat, so Paul waited a little.|수프가 너무 뜨거워서 폴은 조금 기다렸다.|수프가 식어서 폴은 다시 데웠다.|수프가 너무 매워서 폴은 먹지 않았다.|What was wrong with the soup?|It was too hot.|It was cold.|It had too much salt in it.|It was all gone.|too hot to eat은 "너무 뜨거워서 먹을 수 없는"이에요.
We planted ten seeds, but only six of them grew.|우리는 씨앗 열 개를 심었지만 여섯 개만 자랐다.|우리는 씨앗 여섯 개를 심었고 모두 자랐다.|우리는 씨앗 열 개를 심었고 열 개가 모두 자랐다.|How many seeds did not grow?|Four|Six|Ten|Sixteen|열 개 가운데 여섯 개만 자랐으니 자라지 않은 것은 네 개예요.
The firefighter carried the child down the ladder.|소방관은 아이를 안고 사다리를 내려왔다.|소방관은 아이에게 사다리를 가져다주었다.|아이는 혼자서 사다리를 올라갔다.|Who helped the child?|A firefighter|A doctor|A police officer|The child's father|firefighter는 "소방관", carried는 "안고 옮겼다"예요.
Do not touch the wall because the paint is still wet.|페인트가 아직 마르지 않았으니 벽을 만지지 마세요.|페인트가 다 말랐으니 벽을 만져도 돼요.|벽이 아직 더러우니 페인트를 한 번 더 칠하세요.|Why should you not touch the wall?|The paint is not dry.|The wall is very hot.|The wall is old and may fall.|The wall is cold.|still wet은 "아직 젖은"이니까 마르지 않았다는 뜻이에요.
Our team lost the game, but we had a lot of fun.|우리 팀은 경기에 졌지만 아주 재미있었다.|우리 팀은 경기에 이겨서 아주 기뻤다.|우리 팀은 경기에 져서 모두 울었다.|Which one is true?|They had fun.|They won the game.|They did not play the game.|They were angry.|lost the game은 "졌다"지만, but 뒤에 재미있었다고 나와요.
Grandma knits a new scarf for me every winter.|할머니는 겨울마다 나에게 새 목도리를 떠 주신다.|할머니는 여름마다 나에게 새 모자를 사 주신다.|나는 겨울마다 할머니께 목도리를 선물한다.|Who makes the scarf?|Grandma|The speaker|The speaker's mother|A shop worker|knits는 "뜨개질하다"예요. 할머니가 만들어 주세요.
The moon looks small because it is very far away.|달은 아주 멀리 있어서 작아 보인다.|달은 가까이 있어서 크게 보인다.|달은 아주 작아서 잘 보이지 않는다.|Why does the moon look small?|It is far away.|It is smaller than a house.|It is behind the sun.|It is dark.|because 뒤에 까닭이 나와요. far away는 "멀리"예요.
Peter shared his crayons with the new student.|피터는 새로 온 학생과 크레용을 나누어 썼다.|피터는 새로 온 학생의 크레용을 가져갔다.|새로 온 학생은 피터에게 크레용을 사 주었다.|What kind of boy is Peter?|Kind|Lazy|Angry|Always sleepy|share는 "나누어 쓰다"예요. 친절한 아이라는 것을 알 수 있어요.
The museum is free on the first Sunday of every month.|그 박물관은 달마다 첫째 일요일에 무료이다.|그 박물관은 일요일마다 문을 닫는다.|그 박물관은 달마다 첫째 월요일에 무료이다.|When can you visit without paying?|On the first Sunday of the month|Every day of the week|Every Saturday|On the last day of the year|free는 여기서 "무료인"이라는 뜻이에요.
A spider has eight legs, but an ant has only six.|거미는 다리가 여덟 개지만 개미는 여섯 개뿐이다.|거미와 개미는 다리가 여덟 개씩이다.|개미는 다리가 여덟 개지만 거미는 여섯 개뿐이다.|Which animal has more legs?|The spider|The ant|They have the same number.|The bird|거미는 여덟 개, 개미는 여섯 개라서 거미가 더 많아요.
The music was so loud that I could not hear my mom.|음악 소리가 너무 커서 엄마 말씀이 들리지 않았다.|음악 소리가 작아서 엄마 말씀이 잘 들렸다.|엄마 목소리가 너무 커서 음악을 들을 수 없었다.|Why couldn't the speaker hear Mom?|The music was loud.|Mom was far away in the city.|Mom was asleep.|The door was closed.|so loud that은 "너무 시끄러워서 ~했다"예요.
Amy has lived in this town since she was five.|에이미는 다섯 살 때부터 이 마을에 살고 있다.|에이미는 다섯 살 때 이 마을을 떠났다.|에이미는 이 마을에 살기 시작한 지 닷새가 되었다.|When did Amy start to live in the town?|When she was five|Five days ago|When she was a little baby|Last year|since는 "~부터 지금까지"예요.
The bear sleeps all winter and wakes up in spring.|곰은 겨우내 자고 봄에 깨어난다.|곰은 봄에 잠들어 겨울에 깨어난다.|곰은 겨울에 먹이를 찾아다닌다.|When does the bear wake up?|In spring|In the middle of winter|In fall|In summer|wakes up in spring은 "봄에 깨어난다"예요.
You can borrow my pencil if you give it back today.|오늘 돌려준다면 내 연필을 빌려 가도 된다.|내 연필은 네가 가져도 된다.|내일 돌려준다면 내 연필을 빌려 가도 된다.|What must you do with the pencil?|Return it today|Keep it at home|Buy a new one tomorrow|Break it|give it back은 "돌려주다"로, return과 같은 뜻이에요.
The puppy is too small to jump onto the sofa.|강아지는 너무 작아서 소파 위로 뛰어오르지 못한다.|강아지는 작지만 소파 위로 잘 뛰어오른다.|강아지는 너무 커서 소파 밑으로 들어가지 못한다.|What can't the puppy do?|Jump onto the sofa|Eat its food|Run in the yard with kids|Sleep on the floor|too small to jump는 "너무 작아서 뛰어오르지 못하는"이에요.
Chris left his lunch on the table, so his dad brought it to school.|크리스가 식탁에 점심을 두고 가서 아빠가 학교로 가져다주셨다.|크리스는 아빠의 점심을 회사로 가져다드렸다.|크리스가 학교에 점심을 두고 와서 아빠가 집으로 가져오셨다.|Who brought the lunch to school?|Chris's dad|Chris|Chris's teacher|A friend from his class|left는 "두고 갔다"예요. 아빠가 가져다주셨어요.
Penguins are birds, but they cannot fly.|펭귄은 새지만 날지 못한다.|펭귄은 새가 아니라서 날지 못한다.|펭귄은 새이고 멀리 날 수 있다.|Which one is true about penguins?|They are birds.|They can fly high in the sky.|They are fish.|They cannot swim.|Penguins are birds라고 했어요. 다만 날지는 못해요.
The girl in the yellow dress sang the last song.|노란 원피스를 입은 여자아이가 마지막 노래를 불렀다.|노란 원피스를 입은 여자아이가 첫 노래를 불렀다.|여자아이는 마지막에 노란 원피스로 갈아입었다.|What color was the singer's dress?|Yellow|Blue|White and red|Green|in the yellow dress는 "노란 원피스를 입은"이에요.
We walked for two hours before we reached the top of the hill.|우리는 두 시간을 걸어서 언덕 꼭대기에 닿았다.|우리는 언덕 꼭대기에서 두 시간 동안 쉬었다.|우리는 두 시간 만에 언덕에서 내려왔다.|How long did they walk?|Two hours|Two days|Half an hour|The whole night|for two hours는 "두 시간 동안", reached the top은 "꼭대기에 닿았다"예요.
Jay was nervous because it was his first day at school.|제이는 학교에 가는 첫날이라 떨렸다.|제이는 학교에 가는 마지막 날이라 슬펐다.|제이는 학교에 처음 가서 신이 났다.|How did Jay feel?|Nervous|Bored|Angry|Very sleepy|nervous는 "떨리는, 긴장한"이에요.
The fox waited until the farmer fell asleep.|여우는 농부가 잠들 때까지 기다렸다.|여우는 농부가 깨어날 때까지 잤다.|농부는 여우가 잠들 때까지 기다렸다.|What was the fox waiting for?|The farmer to sleep|The sun to come up|The rain to stop|The farmer to bring some food|until은 "~할 때까지", fell asleep은 "잠들었다"예요.
Instead of taking the bus, Dana rode her bike to school.|다나는 버스를 타는 대신 자전거를 타고 학교에 갔다.|다나는 자전거를 타는 대신 버스를 타고 학교에 갔다.|다나는 버스를 타고 가서 자전거를 샀다.|How did Dana go to school?|By bike|By bus|On foot|In her father's car|instead of는 "~하는 대신"이에요. 버스는 타지 않았어요.
My brother broke the cup, but he told the truth.|동생은 컵을 깼지만 사실대로 말했다.|동생은 컵을 깨고 거짓말을 했다.|동생은 깨진 컵을 새것처럼 고쳤다.|What did the brother do after he broke the cup?|He told the truth.|He hid it under his bed.|He told a lie.|He ran away.|told the truth는 "사실대로 말했다"예요.
Plants need water and light to grow.|식물이 자라려면 물과 빛이 필요하다.|식물은 물이 없어도 잘 자란다.|식물은 어두운 곳에서 더 빨리 자란다.|What do plants need?|Water and light|Only water|Sand and wind|Milk and a lot of sugar|need는 "필요하다", to grow는 "자라려면"이에요.
The kids built a tent with two chairs and a blanket.|아이들은 의자 두 개와 담요로 텐트를 만들었다.|아이들은 텐트 안에 의자 두 개를 놓았다.|아이들은 텐트 안에서 담요 두 장을 덮고 잠들었다.|What did the kids make?|A tent|A chair|A warm blanket|A wooden table|built a tent는 "텐트를 만들었다"예요. 의자와 담요는 재료예요.
Turn left at the bank, and you will see the post office.|은행에서 왼쪽으로 돌면 우체국이 보일 거예요.|우체국에서 왼쪽으로 돌면 은행이 보일 거예요.|은행에서 오른쪽으로 돌면 우체국이 보일 거예요.|Where should you turn?|At the bank|At the post office|At the school gate|At the bus stop|turn left at the bank는 "은행에서 왼쪽으로 도세요"예요.
Whales live in the sea, but they come up to breathe.|고래는 바다에 살지만 숨을 쉬러 올라온다.|고래는 바다에 살아서 숨을 쉬지 않는다.|고래는 땅에 살지만 바다에서 먹이를 찾는다.|Why do whales come up?|To breathe|To look for food on land|To sleep|To get warm|to breathe는 "숨을 쉬려고"예요.
Alice is older than Beth, but Beth is taller.|앨리스가 베스보다 나이가 많지만 키는 베스가 더 크다.|베스가 앨리스보다 나이가 많지만 키는 앨리스가 더 크다.|앨리스가 베스보다 나이도 많고 키도 크다.|Who is younger?|Beth|Alice|They are the same age.|No one knows.|앨리스가 나이가 더 많으니 더 어린 사람은 베스예요.
I was about to go to bed when the phone rang.|막 자려고 하는데 전화가 울렸다.|전화가 울려서 잠에서 깼다.|전화를 끊고 나서 바로 잤다.|What was the speaker going to do?|Go to bed|Call a friend|Eat dinner|Buy a new phone|was about to는 "막 ~하려고 했다"예요.
The shop was closed, so we could not buy any ice cream.|가게가 닫혀서 아이스크림을 살 수 없었다.|가게가 열려서 아이스크림을 많이 샀다.|아이스크림이 다 팔려서 가게가 문을 닫았다.|Did they buy ice cream?|No, the shop was closed.|No, they had no money with them.|Yes, they bought one.|Yes, they bought many.|could not buy는 "살 수 없었다"예요. 까닭은 so 앞에 있어요.
Henry never eats fish because he does not like the smell.|헨리는 냄새가 싫어서 생선을 전혀 먹지 않는다.|헨리는 냄새는 싫어하지만 생선을 자주 먹는다.|헨리는 맛있는 냄새가 나는 생선을 좋아한다.|How often does Henry eat fish?|Never|Every day|Sometimes|Once every two weeks|never는 "전혀 ~하지 않는다"예요.
The leaves turn red and yellow before they fall.|나뭇잎은 떨어지기 전에 빨갛고 노랗게 바뀐다.|나뭇잎은 떨어진 뒤에 초록색으로 바뀐다.|빨간 나뭇잎이 노란 나뭇잎보다 먼저 떨어진다.|What happens first?|The leaves change color.|The leaves fall to the ground.|The tree dies.|The snow falls.|before they fall은 "떨어지기 전에"예요. 색이 먼저 바뀌어요.
Both of my brothers can swim, but I can't.|형은 둘 다 수영을 할 수 있지만 나는 못 한다.|형 한 명만 수영을 할 수 있다.|나는 수영을 할 수 있지만 형은 둘 다 못 한다.|Who can't swim?|The speaker|One of the brothers|Both of the brothers|Everyone in the family|말하는 사람이 I can't라고 했어요. both는 "둘 다"예요.
The clock on the wall is ten minutes fast.|벽에 걸린 시계는 십 분 빠르다.|벽에 걸린 시계는 십 분 느리다.|벽에 걸린 시계는 십 분 전에 멈추었다.|The clock says 3:10. What is the real time?|3:00|3:20|3:10|2:10|십 분 빠른 시계가 3시 10분이면 진짜 시각은 3시예요.
Sara picked up the trash and put it in the bin.|세라는 쓰레기를 주워서 쓰레기통에 넣었다.|세라는 쓰레기통을 비우고 방을 쓸었다.|세라는 쓰레기를 땅에 버렸다.|Where is the trash now?|In the bin|On the ground|In Sara's pocket|On the kitchen table|picked up은 "주웠다", put it in the bin은 "쓰레기통에 넣었다"예요.
The boys were quiet so that the baby could sleep.|남자아이들은 아기가 잘 수 있도록 조용히 했다.|남자아이들이 시끄러워서 아기가 깼다.|아기가 조용히 잠들어서 남자아이들도 함께 잤다.|Why were the boys quiet?|To let the baby sleep|To hear the radio|They were very sad.|They were playing hide and seek.|so that은 "~할 수 있도록"이에요.
Almost everyone in my class has a pet, but I don't have one.|우리 반은 거의 모두 반려동물이 있지만 나는 없다.|우리 반에서 나만 반려동물이 있다.|우리 반은 거의 모두 반려동물이 없지만 나는 있다.|Does the speaker have a pet?|No|Yes, a dog|Yes, one small cat|Yes, two birds|I don't have one의 one은 a pet을 말해요. 말하는 사람은 없어요.
Wash your hands before you touch the food.|음식을 만지기 전에 손을 씻어라.|음식을 만진 뒤에 손을 씻어라.|음식을 먹기 전에 그릇을 씻어라.|What should you do first?|Wash your hands|Touch the food|Eat all of the food|Wash the food|before는 "~하기 전에"니까 손을 먼저 씻어요.
The squirrel hides nuts in the ground and eats them in winter.|다람쥐는 땅속에 견과를 숨겨 두고 겨울에 먹는다.|다람쥐는 겨울에 땅을 파고 들어가 잔다.|다람쥐는 나무 위에 견과를 숨겨 두고 여름에 먹는다.|What does the squirrel do with the nuts?|It saves them for winter.|It gives them to other animals.|It sells them.|It throws them away.|땅에 숨겨 두었다가 겨울에 먹으니, 겨울을 위해 모아 두는 거예요.
Nobody knew the answer except Julie.|줄리 말고는 아무도 답을 몰랐다.|줄리만 답을 몰랐다.|줄리를 포함해 모두 답을 몰랐다.|Who knew the answer?|Only Julie|Everyone in the room|Nobody at all|Everyone but Julie|except는 "~ 말고는"이에요. 줄리만 알았어요.
The plane will land in ten minutes, so please sit down.|비행기가 십 분 뒤에 내리니 자리에 앉아 주세요.|비행기가 십 분 뒤에 뜨니 서둘러 타 주세요.|비행기가 십 분 전에 내렸으니 일어나 주세요.|Where are these people?|On a plane|At a bus stop|In a movie theater|At the swimming pool|비행기가 곧 내리니 앉으라고 했어요. 그러니 비행기 안이에요.
Olivia felt better after she drank some warm tea.|올리비아는 따뜻한 차를 마시고 나서 나아졌다.|올리비아는 차가운 차를 마시고 배가 아팠다.|올리비아는 나아진 뒤에 차를 마시러 갔다.|What helped Olivia?|Warm tea|Cold juice|A long walk outside|Some medicine|felt better는 "나아졌다"예요. 따뜻한 차를 마신 뒤에 나아졌어요.
The road was covered with snow, so Dad drove slowly.|길이 눈으로 덮여서 아빠는 천천히 운전하셨다.|길이 말라서 아빠는 빨리 운전하셨다.|길에 눈이 많이 쌓여서 아빠는 눈을 치우셨다.|Why did Dad drive slowly?|There was snow on the road.|There were too many cars.|He was lost.|He was very tired from work.|covered with snow는 "눈으로 덮인"이에요.
My watch stopped, so I did not know what time it was.|시계가 멈추어서 몇 시인지 알지 못했다.|시계를 보고 늦은 것을 알았다.|시계를 잃어버려서 시간을 물어보았다.|What was the problem?|The watch did not work.|The watch was too big.|The speaker lost the watch.|The speaker could not read.|stopped는 "멈추었다"니까 시계가 움직이지 않은 거예요.
Frogs begin their lives in water and later move to land.|개구리는 물에서 삶을 시작해 나중에 땅으로 옮겨 간다.|개구리는 땅에서 태어나 물로 들어간다.|개구리는 땅에서 삶을 시작해 나중에 물로 옮겨 간다.|Where do young frogs live?|In water|On land|In trees|Under the snow|begin their lives in water는 "물에서 삶을 시작한다"예요.
Dan threw the ball over the fence by mistake.|댄은 실수로 공을 울타리 너머로 던졌다.|댄은 일부러 공을 울타리 너머로 던졌다.|댄은 울타리를 넘어가 공을 주워 왔다.|Did Dan want the ball to go over the fence?|No, it was a mistake.|Yes, he wanted it to.|Yes, it was part of the game.|No, he hit it with a bat.|by mistake는 "실수로"예요.
The more you practice, the better you will play.|연습을 많이 할수록 더 잘하게 된다.|연습을 많이 하면 금방 지친다.|잘하는 사람은 연습을 하지 않아도 된다.|How can you play better?|By practicing more|By sleeping more|By buying a new ball|By watching television|the more ~, the better는 "더 많이 ~할수록 더 잘"이에요.
Ella wrote a letter to her aunt, who lives in Canada.|엘라는 캐나다에 사는 이모에게 편지를 썼다.|엘라는 캐나다에서 이모의 편지를 받았다.|엘라는 이모와 함께 캐나다에 산다.|Who lives in Canada?|Ella's aunt|Ella|Ella's best friend|Ella and her aunt|who lives in Canada가 her aunt를 설명해요.
The movie was boring, and some people fell asleep.|영화가 지루해서 몇몇 사람은 잠이 들었다.|영화가 재미있어서 아무도 자지 않았다.|영화가 슬퍼서 몇몇 사람은 울었다.|What was the movie like?|Not interesting|Very funny|Exciting from start to end|Too short|boring은 "지루한"이니까 재미있지 않다는 뜻이에요.
A small mouse helped the lion by cutting the rope.|작은 쥐가 밧줄을 끊어서 사자를 도왔다.|사자가 밧줄을 끊어서 작은 쥐를 도왔다.|작은 쥐가 밧줄로 사자를 묶었다.|How did the mouse help?|It cut the rope.|It called other lions.|It brought food and water.|It opened a door.|by cutting the rope는 "밧줄을 끊어서"예요.
We must be careful because the floor is wet.|바닥이 젖었으니 우리는 조심해야 한다.|바닥이 말랐으니 우리는 뛰어도 된다.|바닥이 더러우니 우리는 청소해야 한다.|What could happen on the floor?|Someone could slip.|Someone could get very hungry.|The floor could sing.|The lights could go out.|젖은 바닥에서는 미끄러질 수 있어요. slip은 "미끄러지다"예요.
Jim didn't see the sign, so he went the wrong way.|짐은 표지판을 보지 못해서 길을 잘못 들었다.|짐은 표지판을 보고 길을 찾았다.|짐은 길을 잘못 들어서 표지판을 보지 못했다.|What did Jim not see?|The sign|The car behind him|The bridge|The river|didn't see the sign은 "표지판을 보지 못했다"예요.
The flowers smell sweet, so many butterflies come to them.|꽃에서 달콤한 냄새가 나서 나비가 많이 찾아온다.|꽃에서 나쁜 냄새가 나서 나비가 오지 않는다.|나비가 많이 와서 꽃이 달콤한 냄새를 낸다.|Why do the butterflies come?|The flowers smell good.|The flowers are very tall.|It is warm there.|They are lost.|smell sweet는 "달콤한 냄새가 나다"예요.
Grace can speak three languages, and she is learning another one.|그레이스는 세 언어를 말할 수 있고 하나를 더 배우고 있다.|그레이스는 세 언어를 배웠지만 모두 잊었다.|그레이스는 네 언어를 말할 수 있고 하나를 가르치고 있다.|How many languages does Grace speak now?|Three|Four|One|None of them well|can speak three languages라고 했어요. 하나는 아직 배우는 중이에요.
The box looked heavy, but it was empty.|상자는 무거워 보였지만 비어 있었다.|상자는 가벼워 보였지만 무거웠다.|상자는 무거워서 아무도 들지 못했다.|What was in the box?|Nothing|Heavy rocks|Old books and toys|A cat|empty는 "비어 있는"이에요. 안에 아무것도 없었어요.
Snow began to fall while we were waiting for the bus.|버스를 기다리는 동안 눈이 내리기 시작했다.|버스에서 내리자 눈이 그쳤다.|눈이 내리는 동안 버스가 오기 시작했다.|What were they doing when the snow began?|Waiting for the bus|Riding on the bus|Making a snowman|Sleeping at home|while은 "~하는 동안"이에요.
Every student brought something to eat for the party.|모든 학생이 파티에 먹을 것을 가져왔다.|몇몇 학생만 파티에 먹을 것을 가져왔다.|모든 학생이 파티에서 선물을 받았다.|What did the students bring?|Food|Music|Presents for the teacher|Games|something to eat은 "먹을 것"이에요.
The sun had already set when they got home.|그들이 집에 왔을 때 해는 이미 져 있었다.|그들이 집에 왔을 때 해가 막 뜨고 있었다.|그들은 해가 지기 전에 집에 왔다.|What was it like outside when they got home?|Dark|Bright and sunny|Very hot|Full of snow|had already set은 "이미 졌다"예요. 해가 졌으니 어두웠어요.`.split('\n').map(l => l.split('|'));

/* 낱말: 낱말|뜻|품사|문장|묶음(뜻이 비슷해서 함께 보기로 내지 않는 낱말끼리 같은 ~이름, 없으면 빈칸) */
const WORD3 = `afraid|무서워하는|a|My little brother is [afraid] of big dogs.|~fear
agree|동의하다|v|I [agree] with you. It is a good idea.|
alone|혼자|d|He does not like to eat [alone].|
angry|화난|a|Mom was [angry] because I broke the window.|
answer|대답|n|Do you know the [answer] to this question?|
arrive|도착하다|v|The train will [arrive] at ten.|
asleep|잠든|a|Be quiet. The baby is [asleep].|
aunt|이모, 고모|n|My [aunt] is my mother's sister.|
bake|굽다|v|We will [bake] a cake for her birthday.|
basket|바구니|n|She put the eggs in a [basket].|
beach|바닷가|n|We made a sand castle at the [beach].|
believe|믿다|v|I can't [believe] that you ate ten pancakes!|
below|~보다 아래에|d|The fish swim [below] the boat.|
blanket|담요|n|I sleep under a warm [blanket].|
borrow|빌리다|v|May I [borrow] your eraser?|
bottom|맨 아래, 바닥|n|The toy is at the [bottom] of the box.|
brave|용감한|a|The [brave] girl saved her friend.|
breathe|숨 쉬다|v|We need air to [breathe].|
bridge|다리|n|We crossed the river on a [bridge].|
bright|밝은|a|The sun is very [bright] today.|
bring|가져오다|v|Please [bring] your lunch tomorrow.|~bring
broken|부서진, 고장 난|a|My toy car is [broken], so it can't move.|
build|짓다|v|Birds [build] nests in trees.|
busy|바쁜|a|Dad is [busy] with his work today.|
careful|조심하는|a|Be [careful] with that sharp knife.|
carry|들고 가다, 나르다|v|Can you [carry] this heavy bag for me?|~bring
catch|잡다|v|Throw the ball, and I will [catch] it.|
change|바꾸다, 바뀌다|v|Leaves [change] color in the fall.|
cheap|값이 싼|a|This pencil is [cheap]. It is only ten cents.|
choose|고르다|v|You can [choose] one of these three cookies.|
clean|깨끗한|a|My hands are [clean] because I washed them.|
climb|오르다|v|Monkeys can [climb] tall trees.|
cloud|구름|n|A dark [cloud] covered the sun.|
corner|모퉁이, 구석|n|The chair is in the [corner] of the room.|
cough|기침하다|v|I [cough] a lot when I have a cold.|
count|세다|v|Can you [count] from one to one hundred?|
cousin|사촌|n|My [cousin] is my uncle's son.|
cross|건너다|v|Look both ways before you [cross] the street.|
cry|울다|v|Babies [cry] when they are hungry.|
dangerous|위험한|a|It is [dangerous] to play with fire.|
dark|어두운|a|I can't see because the room is [dark].|
deep|깊은|a|The water is too [deep] to stand in.|
different|다른|a|My socks are two [different] colors.|
dirty|더러운|a|His shoes are [dirty] from the mud.|
dream|꿈|n|I had a [dream] about flying last night.|
drop|떨어뜨리다|v|Don't [drop] the glass, or it will break.|
early|일찍|d|I got up [early] to see the sun rise.|
earth|지구|n|The moon goes around the [earth].|
enjoy|즐기다|v|I [enjoy] playing games with my friends.|
enough|충분한|a|We have [enough] food for everyone.|
enter|들어가다|v|Please knock before you [enter] the room.|
favorite|가장 좋아하는|a|Blue is my [favorite] color.|
feather|깃털|n|I found a bird's [feather] on the grass.|
feed|먹이를 주다|v|I [feed] my dog every morning.|
field|들판, 밭|n|The cows are eating grass in the [field].|
fill|채우다|v|Please [fill] my cup with water.|
finish|끝내다|v|You can play after you [finish] your homework.|
follow|따라가다|v|The ducklings [follow] their mother everywhere.|
forest|숲|n|Many wild animals live in the [forest].|
forget|잊다|v|Don't [forget] to bring your umbrella.|
forgive|용서하다|v|I said sorry, so please [forgive] me.|
fresh|신선한|a|These apples are [fresh] from the tree.|
friendly|다정한|a|Our new neighbor is [friendly] and always says hello.|
garden|정원, 텃밭|n|We grow flowers in our [garden].|
gentle|부드러운, 온화한|a|Be [gentle] when you hold the baby.|
gift|선물|n|I gave her a [gift] on her birthday.|
grow|자라다|v|Puppies [grow] very quickly.|
guess|짐작하다, 알아맞히다|v|Can you [guess] what is in the box?|
happen|일어나다, 생기다|v|What will [happen] if I push this button?|
hard|단단한, 어려운|a|The rock is too [hard] to break.|
heavy|무거운|a|This bag is too [heavy] for me to lift.|
hide|숨다, 숨기다|v|Let's [hide] behind the door and surprise him.|
hole|구멍|n|There is a [hole] in my sock.|
hope|바라다|v|I [hope] it snows tomorrow.|
hungry|배고픈|a|I'm [hungry]. Let's eat lunch.|
hurry|서두르다|v|We must [hurry], or we will miss the bus.|
island|섬|n|An [island] has water all around it.|
join|함께하다, 가입하다|v|Do you want to [join] our soccer team?|
kitchen|부엌|n|Mom is cooking in the [kitchen].|
ladder|사다리|n|He climbed the [ladder] to fix the roof.|
later|나중에|d|I'm busy now. I will call you [later].|
laugh|웃다|v|His funny jokes make me [laugh].|
lazy|게으른|a|The [lazy] cat sleeps all day.|
learn|배우다|v|I want to [learn] how to swim.|
leave|떠나다|v|The bus will [leave] in five minutes.|
loud|소리가 큰|a|The music is so [loud] that my ears hurt.|
lucky|운이 좋은|a|I was [lucky] to find my lost ring.|
meal|식사|n|Breakfast is the first [meal] of the day.|
middle|가운데|n|There is a tree in the [middle] of the yard.|
mistake|실수|n|I made a [mistake], so I erased it.|
mountain|산|n|There is snow on top of the [mountain].|
neighbor|이웃|n|Our [neighbor] lives in the house next door.|
nervous|긴장한, 떨리는|a|I feel [nervous] before a test.|~fear
noise|소음, 시끄러운 소리|n|The old car makes a loud [noise].|
notice|알아차리다|v|Did you [notice] my new haircut?|
ocean|바다, 대양|n|Whales live in the [ocean].|
offer|권하다, 제안하다|v|She will [offer] her seat to the old man.|
own|자기 자신의|a|I want to have my [own] room.|
pack|짐을 싸다|v|I need to [pack] my bag for the trip.|
pick|줍다, 따다|v|We went to the farm to [pick] strawberries.|
plant|심다|v|We will [plant] a tree in the yard.|
poor|가난한|a|The [poor] man had no money for food.|
practice|연습하다|v|I [practice] the piano every day.|
pretend|~인 척하다|v|The kids [pretend] to be pirates.|
promise|약속하다|v|I [promise] to come back soon.|
proud|자랑스러운|a|My parents were [proud] of me when I won.|
pull|당기다|v|Two horses [pull] the cart.|
quickly|빨리|d|She ran [quickly] to catch the bus.|
quiet|조용한|a|Please be [quiet] in the library.|
reach|닿다, 도착하다|v|I can't [reach] the top shelf.|
ready|준비된|a|Dinner is [ready]. Come and eat!|
remember|기억하다|v|I can't [remember] his name.|
ripe|잘 익은|a|The bananas are yellow and [ripe].|
sad|슬픈|a|She was [sad] because her fish died.|
safe|안전한|a|You are [safe] inside the house.|
scared|겁먹은|a|I was [scared] when the lights went out.|~fear
secret|비밀|n|Don't tell anyone. It is a [secret].|
seed|씨앗|n|A tiny [seed] can grow into a big tree.|
share|나누다, 함께 쓰다|v|Let's [share] this pizza.|
sharp|날카로운|a|The cat has [sharp] claws.|
shout|소리치다|v|Don't [shout]. I can hear you.|
shy|수줍은|a|The [shy] boy hid behind his mother.|
sick|아픈|a|He stayed in bed because he was [sick].|
simple|간단한, 쉬운|a|The game is [simple]. Anyone can play it.|
sink|가라앉다|v|A stone will [sink] in water.|
smell|냄새|n|I love the [smell] of fresh bread.|
strange|이상한|a|I heard a [strange] sound in the dark.|
strong|힘이 센|a|An elephant is big and [strong].|
surprise|뜻밖의 일, 놀라움|n|The party was a big [surprise] for her.|
teach|가르치다|v|Can you [teach] me how to ride a bike?|
thick|두꺼운|a|This book is [thick]. It has 500 pages.|
thirsty|목마른|a|I'm [thirsty]. Can I have some water?|
throw|던지다|v|[Throw] the ball to me!|
tiny|아주 작은|a|An ant is a [tiny] insect.|
together|함께|d|We walk to school [together].|
touch|만지다|v|Don't [touch] the hot stove.|
travel|여행하다|v|I want to [travel] around the world.|
trouble|곤란, 문제|n|He was in [trouble] because he told a lie.|
understand|이해하다|v|I don't [understand] this question. Please help me.|
village|마을|n|Only fifty people live in this small [village].|
visit|방문하다|v|We [visit] our grandparents every month.|
wait|기다리다|v|Please [wait] here until I come back.|
warm|따뜻한|a|This coat keeps me [warm] in winter.|
waste|낭비하다|v|Don't [waste] water. Turn off the tap.|
weak|약한|a|He felt [weak] after he was sick.|
weather|날씨|n|The [weather] is sunny and warm today.|
whisper|속삭이다|v|We must [whisper] because the baby is sleeping.|
wild|야생의|a|Lions and tigers are [wild] animals.|
wise|지혜로운|a|The [wise] old man always gave good advice.|
wonder|궁금해하다|v|I [wonder] where my cat went.|
worry|걱정하다|v|Don't [worry]. Everything will be fine.|
wrap|싸다, 포장하다|v|Let's [wrap] the present in red paper.|
young|어린, 젊은|a|My sister is too [young] to go to school.|`.split('\n').map(l => l.split('|'));

const D = { READ, WORD, GRAM, CVC, ABC, SENT, WORD3 };
if (typeof module !== 'undefined') module.exports = D; else root.EnglishData = D;
})(this);

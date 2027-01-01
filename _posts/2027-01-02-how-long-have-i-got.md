---
title: "How Long Have I Got?"
subtitle: "Doctors often guess wrong, and the usual answer hides the most important part."
summary: |-
  **Doctors predicted correctly one time in five** when they estimated how long dying patients would live, and most of their errors were too hopeful.
  A median is the middle of a group, not the fate of a person.
  ==A better answer is a range: the worst case, the typical case and the best case.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Statistics, Survival analysis, Cancer]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

Paul Kalanithi had been taught how to handle this question. As a neurosurgeon he knew the rules: be honest, leave room for hope, speak in ranges, keep patients away from survival charts. Then, at thirty-six, he was found to have advanced lung cancer, and he wanted the number as badly as anyone. His own specialist would not give him one.[^1]

He was not being refused out of coldness. The number is harder to give than it sounds. Part of the difficulty is human. Doctors are bad at guessing, and they are worst at guessing about people they like. Part of it is mathematical. Even a perfect number can mislead, because of what people think it means.

This article is about both parts. It explains where survival figures come from, and how to read the curve that lies behind them, which is one of the most useful things a person can learn about statistics. It looks at a famous number that fooled a candidate for president. And it ends with a better way to answer, which needs no computer and can be done in your head.

## For a long time, nobody said

There was a time when the question would not have been answered at all.

In 1961 a survey asked American doctors what they told patients who had cancer. Ninety percent said that they preferred not to tell them. They told the husband, or the wife, or the children. To the patient they spoke of a growth, or an infection, or they changed the subject. Patients had already been asked, in another study, what they wanted. Most had said that they wanted to know.

In 1979 another group of doctors was given the same questions. This time more than 90 percent said that they preferred to tell the truth.[^2] It was a complete reversal, in only eighteen years. Few habits in medicine have ever turned around so fast.

Nothing new had been discovered about cancer that could explain it. The world around the hospital had changed. Patients had begun to ask for rights. There had been scandals, in which people had been used in experiments without being told. Treatments had become better, so there was more to decide, and you cannot decide about something that nobody has mentioned.

But telling someone the name of a disease is not the same as telling them what it will do. In a more recent American study of 590 people with cancer that had spread, 71 percent said that they wanted to know how long they might have. Fewer than 18 percent had been told by a doctor.[^3]

So the silence did not end. It moved. We now say the word "cancer", and we go quiet at the next question.

## How often doctors are right

Perhaps doctors are silent because they know how often they are wrong.

Nicholas Christakis, a physician and sociologist, and Elizabeth Lamont, an oncologist, tested it directly. When patients entered hospice care in Chicago, they asked each patient's doctor how long the patient would live. Then they waited.[^4]

For 468 patients, the predictions were close only 20 percent of the time. In 63 percent the doctor was too hopeful. In the rest the doctor was too gloomy. On average the doctors overestimated survival by a factor of 5.3. Half of the patients had died within 24 days.

Think about what that factor means for a family. Someone is told "about three months", and plans for three months. There will be time for the daughter to come home after her exams. In fact there are two and a half weeks.

Knowing the patient well did not help. Doctors who had known a patient longer tended to be less accurate. It is an uncomfortable finding, and a human one. The closer you stand to someone, the harder it is to see how near the edge they are. Christakis and Lamont suggested something simple, which is to ask a second doctor who is experienced and not involved.

There is another trick, which is to change the question. Instead of asking a doctor "How long will this person live?", you ask, "Would you be surprised if this person died within the next year?" It sounds like a small change. It takes away the need to name a number, and it allows a doctor to admit a feeling. It became popular, and in 2017 a Canadian group collected the studies that had tested it. There were 16 of them, with more than 11,000 patients.[^5]

It works, but only moderately. Of the patients who did die, the doctors had said "I would not be surprised" about 67 percent. So they had missed a third. And of all the patients they had worried about, only 37 percent actually died in the period.

That second figure is easy to misread, so let us stay with it. It does not mean that the doctors were foolish. They were asked who *might* die, and most people who might die do not. It means that the answer is a good reason to begin a conversation. It is a bad reason to end one.

## Where the numbers come from

If doctors' guesses are poor, we should look at data. And there is a great deal of it. But data about survival has a problem that other data does not have, and the solution to it is one of the cleverest ideas in statistics.

Suppose you want to know how long people live with a certain disease. You follow ten patients. After two years you have to write your report. Some have died, and you know exactly how long they lived. But some are still alive. What should you write down for them?

You cannot write "two years", because that is not how long they lived. It is only how long you watched. You cannot leave them out, because they are the ones who did best, and without them the disease would look worse than it is. And you cannot wait for everyone to die, because that might take thirty years, and the next patient is sitting in the waiting room.

Statisticians have a word for these half-known lives. They are *censored*. We know that the person lived at least this long, and the rest is hidden.

In the early 1950s two young mathematicians were working on this without knowing of each other. Paul Meier had met it in medicine. Edward Kaplan worked at Bell Laboratories, and he was not thinking about patients at all. He was studying vacuum tubes, the glass parts that kept telephone cables working at the bottom of the sea. Some had failed, and others were still glowing. The problem was exactly the same.

Both had studied with the same teacher, and both sent an article to the same journal. The editor told them to turn the two into one. Meier was annoyed. It took them about four years, by letter, to agree.[^6] The paper came out in 1958, and for ten years hardly anyone used it. Then cancer doctors found it. By 2017 it had been cited more than 44,000 times, which makes it one of the most cited papers in the history of science. Almost every survival curve you will ever see is drawn in the way that it describes.

## Draw one yourself

The idea is so simple that you can do it with a pencil. Here are ten patients. I have invented them.

Six died, after 2, 3, 5, 8, 11 and 16 months. Four were still alive when they were last seen, at 6, 14, 20 and 24 months.

Start at the top, with everybody alive. Move to the right. Each time someone dies, ask one question only: of the people who were still being followed at that moment, what share survived it?

- At 2 months, 10 people were being followed and one died. So 9 out of 10 survived the moment. The curve drops to 90 percent.
- At 3 months there were 9, and 8 survived. Multiply: 0.90 times 8/9 is 0.80.
- At 5 months there were 8, and 7 survived. Now we are at 0.70.
- At 6 months one person was last seen alive. Nobody has died, so the curve does not move. But from now on there is one person fewer to count.
- At 8 months there were 6 left, and 5 survived. 0.70 times 5/6 is 0.58.
- At 11 months there were 5, and 4 survived. 0.58 times 4/5 is 0.47.
- At 16 months there were only 3, and 2 survived. 0.47 times 2/3 is 0.31.

![A line that goes down in six steps, from 100 percent at the start to about 31 percent at 16 months, and then runs flat to 24 months. Small marks show the four people last seen alive. The line passes 50 percent at 11 months](/images/survival-steps.png)
*Ten invented patients. The line falls only when someone dies.*

The place where the line passes 50 percent is the median. Here it is 11 months.

If we had left out the four who were still alive, we would have had only the six who died, and the middle of those is 6.5 months. That would have been much too dark, and it would have been wrong for a reason that is easy to miss. We would have thrown away the survivors for the crime of surviving.

The person who was seen for only six months still helped. For six months, they were evidence that it is possible to be alive. Then they step out, quietly, and the method does not pretend to know the rest. I find something decent in that.

## How to read the curve

Once you can draw it, you can read it. A group of surgeons wrote a practical guide for their colleagues, and its warnings are worth knowing.[^7]

**Look at the whole line, not at one point.** Two treatments can be equal at one year and very different at three.

**Be careful at the right-hand end.** In our example the line runs flat from 16 to 24 months, at 31 percent. It looks like good news, as if nobody dies after 16 months. But it rests on two people. If one of them had died at 20 months, the line would have dropped by half. Good journals print the number of people still being followed under the curve, and you should always look for it. When it gets small, the line is only a guess.

**Ask who was left out.** If many people disappeared from a study, ask why. If they stopped coming because they were too ill, the curve will be too kind.

**Ask what is being counted.** Some curves show death from any cause. Others show only death from the disease. The second always looks better.

## What a median hides

Now suppose that the doctor does give a number. It will usually be a median, and that is where the trouble starts.

In July 1982 Stephen Jay Gould, who studied fossils and evolution, learned that he had mesothelioma, a rare cancer of the lining of the abdomen. He asked his doctor what he should read. She told him, as gently as she could, that there was nothing in the medical literature worth reading. Naturally he went straight to the library.

He read that the disease was incurable, with a median survival of eight months. He sat there, he says, for a while, stunned. Most people, he wrote later, would take the sentence to mean "I will probably be dead in eight months."[^8]

He was a scientist who had spent his life on variation, so he read it differently. A median of eight months means that half of the patients die sooner. It also means that half live longer. And the two halves are not the same shape. The first is squeezed between zero and eight months, because nobody can survive for less than no time. The second has no such wall. It can stretch for years.

![A falling curve. Half of the people are alive at 8 months, a quarter at 16 months and one in eight at 24 months](/images/beyond-the-median.png)
*A simple illustration, drawn for this post. It assumes the same risk every month. Real diseases do not behave so neatly.*

Look at the picture. It has the same median as the one that frightened him. Yet one person in four is alive at twice the median, and one in eight at three times the median. None of them is a miracle. They are part of the curve.

We are trained, he says, to think that the average is the real thing and that the variation around it is a kind of untidiness. He thought that it was the other way round. Variation is the reality. The average is something we make up to describe it.

Gould then asked where he was likely to be on that curve. He was young, the disease had been found early, he had good care, and he would be given a new treatment that the old figures knew nothing about. He decided that he had reason to hope for the long tail. He died in 2002, twenty years later, of a different cancer.[^9]

His story is often told as proof that attitude beats disease. That is not what he argued. Someone had to be in the tail. He only said that the tail is real, and that a single number in the middle of the page had hidden it.

## When the tail becomes a shelf

For most of the twentieth century the tail of a curve like this was thin, and it came down to zero in the end. In recent years a few treatments have changed its shape.

One example is melanoma, a skin cancer, after it has spread. In 2015 Dirk Schadendorf and his colleagues put together the results of 12 studies of a drug called ipilimumab.[^10] It does not attack the cancer itself. It releases a brake on the patient's immune system. In 1,861 patients, the median survival was 11.4 months.

If you had heard only that, you would have been deeply disappointed. But look at the curve. At three years, 22 percent were alive. And from about that point the line almost stopped falling. Some people had been followed for nearly ten years, and the line was still flat.

What does a doctor say to a patient with such a curve? "About eleven months" is true and badly misleading. "Most people do not live long, but about one in five may live for many years" is also true, and it is a completely different sentence. It asks the patient to prepare for two different futures at once.

The median was designed for a world in which everyone's story was more or less the same story, shorter or longer. Where there are two kinds of story, the middle describes nobody.

## The number that changes as you live

There is another thing that a single number hides. It goes out of date every day.

A survival figure is usually given from the moment of diagnosis. But someone who has already lived two years is no longer standing at that moment. The people who were going to die in the first two years have done so, and this person is not among them.

Dutch researchers showed how much this matters for one of the hardest cancers, cancer of the pancreas, in 3,082 people who had been able to have surgery.[^11] They asked how likely it was that a person would reach five years.

| Already survived | Chance of reaching five years |
|---|---|
| Just had the operation | 15% |
| 1 year | 23% |
| 2 years | 42% |
| 3 years | 61% |
| 4 years | 82% |

No new treatment explains these numbers. The people only went on living, and each year changed the odds. Yet many patients carry the first figure with them for years. They have been told "15 percent" in the worst week of their lives, and no one has ever told them that it is no longer true.

It works in the same way for everybody, by the way. Life expectancy at birth in the United States is 79. That does not mean that someone who is 78 has one year left. On average, they have more than ten.[^12]

## A number that fooled a candidate

So far we have been reading survival figures from the patient's side of the desk. They are also used in public, and there they can go wrong in a different way.

In 2007 Rudy Giuliani, who was running for president, said that he had had prostate cancer, and that in America his chance of surviving it was 82 percent. In England, he said, under "socialized medicine", it was only 44 percent.[^13]

The two figures were roughly what the statistics showed. The conclusion was false. At the time, men in the two countries were dying of prostate cancer at about the same rate.

How can both be true? Gerd Gigerenzer, a psychologist who has spent his career on how people understand risk, explains it with two traps.

The first is about when the clock starts. Imagine a man who will die of prostate cancer at 70, whatever anyone does. In one country the cancer is found when he has symptoms, at 67. He lives three years, so he counts as someone who did *not* survive five. In another country a blood test finds it at 60. He also dies at 70. But now he has lived ten years with the diagnosis, and he counts as a survivor. Not one day has been added to his life. Only the knowledge came earlier.

The second trap is about who is counted. Some cancers grow so slowly that they would never have caused any trouble. If you test every man, you will find many of these. All of them will "survive", because they were never in danger. Add 2,000 such men to 1,000 who are really ill, and the survival rate rises beautifully, while exactly the same number of people die.

Gigerenzer and his colleague Odette Wegwarth report that across the 20 most common kinds of solid tumour, over about 50 years, changes in five-year survival had no connection at all with changes in the number of deaths.

And this does not only fool politicians. They asked 65 German doctors, specialists in internal medicine, about such figures. When they were shown survival rates, 78 percent thought that the screening test was effective. When they were shown the death rates for the same test, 5 percent did. Only two of the 65 could explain the first trap. None could explain the second.

So there is a rule worth writing on the inside of your hand. To compare two *treatments* for people who have already been diagnosed, survival rates are fine. To compare two countries, two periods or the value of a screening test, ask for death rates.

## A better answer

Let us go back to the person in the chair. If one number misleads, what should a doctor say?

Belinda Kiely, an oncologist in Sydney, and her colleagues offered a method simple enough to do in your head.[^14] They studied 36 trials that included 13,083 women with advanced breast cancer, and found that the whole spread of survival could be estimated from the median alone.

| Scenario | Multiply the median by | If the median is 8 months |
|---|---|---|
| Worst case | A quarter | 2 months |
| Typical, from | Half | 4 months |
| Typical, to | Double | 16 months |
| Best case | Three | 24 months or more |

The worst case describes roughly the one person in ten who does least well, and the best case the one in ten who does best. About half of all people fall in the typical range.

So instead of "about eight months", a doctor could say: for most people like you it is between four and sixteen months. For a few it is only two. For a few it is two years or more. This takes three sentences instead of one, and it tells the truth about what is not known.

You may have noticed something. The simple curve I drew above, with the same risk every month, gives almost the same answers. A quarter of the people are alive at double the median, and one in eight at three times. Kiely's rule works because many real curves have roughly this shape. It would not work for a curve with a shelf. And the multiples were worked out for one disease. They are a starting point for others, not a law.

## How to say it

A good answer can still be given badly. Three American doctors, Anthony Back, Robert Arnold and Timothy Quill, wrote a short guide to the conversation, and its title has become a saying among doctors: hope for the best, and prepare for the worst.[^15]

Their point is that most people think that they have to choose. Either we hope, and do not talk about dying, or we talk about dying, and give up hope. The authors say that people can do both at once, and that most of us do so all the time. We hope that the house will not burn down, and we buy insurance.

So they suggest that a doctor should name both at the beginning. I hope that this treatment works for you, and I will do everything I can to help it. I also think that we should talk about what would matter to you if it did not. If a patient says "I don't want to talk about it", the doctor can accept that and leave the door open. If a patient says "I'm worried that this means giving up", the doctor can answer the worry and not the words.

Many doctors are afraid that such talks do harm. They imagine that the truth will break the patient, or the friendship between them. In the study of 590 patients that I mentioned at the beginning, the researchers looked for exactly this. They found no sign that talking about time had made people more distressed or had damaged their trust in the doctor. What it did was make their own expectations more realistic.[^3]

Atul Gawande, a surgeon who has written much about the end of life, admits that he began his research because he did not know how to have these conversations himself. He describes a medical system that is very good at selling lottery tickets and very bad at preparing people for the likely result, which is that the ticket will not win.[^16]

## Hearing it

A better answer still has to be heard. Jane Weeks and her colleagues asked 1,193 people who were having chemotherapy for lung or bowel cancer that had already spread. At that stage the treatment can extend life and ease symptoms, but it very rarely cures. Among those with lung cancer, 69 percent did not seem to understand this. Among those with bowel cancer it was 81 percent.[^17]

Then came the finding that should trouble every kind doctor. Patients who rated their doctor's communication most highly were *more* likely to have misunderstood. Perhaps some doctors were liked because they had let a false hope stand.

It is not always the doctor's fault. People hear what they can bear to hear. A person who has just been told that they have cancer may remember almost nothing of the next twenty minutes. Some know very well, and say something else to a stranger with a questionnaire. Hope and knowledge can live in the same head without being introduced.

This is why one conversation is not enough, and why it helps to have someone else in the room, and why the best question may be the one that comes at the end: can you tell me in your own words what you have understood?

## Questions to ask

If you, or someone you love, ever has to ask, these may help more than "How long have I got?"

- **What are the worst case, the best case, and what usually happens?** It is easier to answer than one number, and it is more honest.
- **Who were the people in those figures?** Were they older than me, or sicker? Were they treated ten years ago, with older drugs?
- **How old is the figure, and has it changed since I was diagnosed?** Ask again after a year.
- **Is there a group that does much better?** And is there any way of knowing whether I am in it?
- **What would you expect to see first if things were going badly?** Signs are often more useful than dates.
- **If time is short, what would you not want me to miss?**

And for reading the news, there are two more. Is this a survival rate or a death rate? And how many people were left at the end of that line?

## What the number is for

People who ask for a number are rarely asking about statistics. They want to know whether to begin the book, or sell the house, or go and see a brother they have not spoken to for years. "What should I do with the time?" is the real question, and the number is only a way of asking it.

Kalanithi came to see this about himself. He had wanted the curve. If he had three months, he would spend them with his family. If he had a year, he would write. If he had ten, he would go back to treating patients. The trouble was that the curve could not choose among them. He came to think that the number was the wrong thing to ask for. "The angst of facing mortality has no remedy in probability," he wrote.

He died in 2015, at thirty-seven. In the time he had, he returned to the operating room, had a daughter and wrote a book. He did a little of each plan, without ever being told which one was right.

Statistics cannot tell you how long you have. Used well, it can tell you how wide the uncertainty is, and it can stop one number from closing a door that is still open. That is less than people hope for. It is a good deal more than silence.

## Words worth keeping

- **Prognosis**: a forecast of how an illness will develop.
- **Median**: the middle value. Half are below it and half above.
- **Censored**: followed only up to a point, so that the end is not known.
- **Tail**: the long, thin end of a curve, where the unusual cases are.
- **Lead time**: how much earlier a disease is found because of a test.
- **Overdiagnosis**: finding a disease that would never have caused harm.
- **Conditional survival**: the chance of living on, given how long you have lived already.

## Read the originals

- Stephen Jay Gould, ["The Median Isn't the Message"](https://journalofethics.ama-assn.org/article/median-isnt-message/2013-01). About 2,300 words. Few essays explain a statistical idea with so much at stake.
- Paul Kalanithi, a neurosurgeon, ["How Long Have I Got Left?"](https://www.nytimes.com/2014/01/25/opinion/sunday/how-long-have-i-got-left.html) in the *New York Times*, which may need a subscription, and ["Before I Go"](https://stanmed.stanford.edu/before-i-go/), which is free.
- Anthony Back, Robert Arnold and Timothy Quill, all physicians, ["Hope for the Best, and Prepare for the Worst"](https://medsites.vumc.org/sites/default/files/PCEC/Back-hope-for-the-best-prepare-for-the-worst_AIM_2003.pdf). Five pages, with sentences you could really say.
- Gerd Gigerenzer and Odette Wegwarth on [five-year survival rates](https://pure.mpg.de/pubman/item/item_2097220_12/component/file_3562680/Gigerenzer_Five_2013_VerlPDF_final_LS.pdf). Short and sharp.

[^1]: "'How long have I got left?' A doctor-turned-patient struggles with the question", Advisory Board, 2014, on Paul Kalanithi's essay in the *New York Times*. [Link](https://www.advisory.com/Daily-Briefing/2014/01/28/How-long-have-I-got-left-A-doctor-turned-patient-struggles-with-the-question)
[^2]: A history of how American doctors came to tell patients the truth about cancer, with the surveys by Donald Oken (1961) and Dennis Novack (1979). [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4991917/)
[^3]: US National Cancer Institute, on a study led by Holly Prigerson in the *Journal of Clinical Oncology*, 2015. [Link](https://www.cancer.gov/news-events/cancer-currents-blog/2015/prognosis-discussion)
[^4]: Nicholas Christakis and Elizabeth Lamont, "Extent and determinants of error in doctors' prognoses in terminally ill patients", *BMJ*, 2000. A prediction counted as accurate if it was within 33 percent of the real survival. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC27288/)
[^5]: James Downar and colleagues, "The 'surprise question' for predicting death in seriously ill patients: a systematic review and meta-analysis", *CMAJ*, 2017. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5378508)
[^6]: "Edward L. Kaplan and the Kaplan-Meier survival curve", *BSHM Bulletin*, 2018. [Link](https://www.est.ufmg.br/~enricoc/pdf/sobre/Edward%20L.%20Kaplan%20and%20the%20Kaplan-Meier%20Survival%20Curve.pdf)
[^7]: Jason Rich and colleagues, "A practical guide to understanding Kaplan-Meier curves", *Otolaryngology, Head and Neck Surgery*, 2010. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC3932959)
[^8]: Stephen Jay Gould, "The Median Isn't the Message", 1985, reprinted in the *AMA Journal of Ethics*, 2013. [Link](https://journalofethics.ama-assn.org/article/median-isnt-message/2013-01)
[^9]: "Stephen Jay Gould", Wikipedia. [Link](https://en.wikipedia.org/wiki/Stephen_Jay_Gould)
[^10]: Dirk Schadendorf and colleagues, "Pooled analysis of long-term survival data from phase II and phase III trials of ipilimumab in unresectable or metastatic melanoma", *Journal of Clinical Oncology*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5089162)
[^11]: "Conditional survival after resection for pancreatic cancer: a population-based study and prediction model", *Annals of Surgical Oncology*, 2020. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC7311496)
[^12]: Elizabeth Arias and colleagues, "United States Life Tables, 2024", *National Vital Statistics Reports*, 2026. [Link](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf)
[^13]: Gerd Gigerenzer and Odette Wegwarth, "Five year survival rates can mislead", *BMJ*, 2013. [Link](https://pure.mpg.de/pubman/item/item_2097220_12/component/file_3562680/Gigerenzer_Five_2013_VerlPDF_final_LS.pdf)
[^14]: Belinda Kiely and colleagues, "How long have I got? Estimating typical, best-case, and worst-case scenarios for patients starting first-line chemotherapy for metastatic breast cancer", *Journal of Clinical Oncology*, 2011. [Link](https://pubmed.ncbi.nlm.nih.gov/21189397/)
[^15]: Anthony Back, Robert Arnold and Timothy Quill, "Hope for the best, and prepare for the worst", *Annals of Internal Medicine*, 2003. [Link](https://medsites.vumc.org/sites/default/files/PCEC/Back-hope-for-the-best-prepare-for-the-worst_AIM_2003.pdf)
[^16]: "Dr. Atul Gawande: make end of life more humane", NPR, 2010. [Link](https://www.npr.org/2010/07/29/128828629/dr-atul-gawande-make-end-of-life-more-humane)
[^17]: Jane Weeks and colleagues, "Patients' expectations about effects of chemotherapy for advanced cancer", *New England Journal of Medicine*, 2012. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC3613151)

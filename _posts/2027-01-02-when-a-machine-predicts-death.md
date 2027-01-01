---
title: "When a Machine Predicts Death"
subtitle: "Algorithms can tell which patients are likely to die soon. The harder question is what a hospital should do with the answer."
summary: |-
  **A program at Stanford could pick out patients who would die within a year,** and it was right about nine times in ten when it was most sure.
  Other programs have learned the wrong lesson from good data, or failed when they moved to a new hospital.
  ==A prediction helps only if it starts a conversation.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Machine learning, End of life, Statistics]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

At a nursing home in Rhode Island there was once a cat named Oscar. Now and then he would climb onto someone's bed, curl up and stay, and soon afterwards that person would die. It happened about fifty times. The staff learned to telephone the family when Oscar lay down.

The oncologist Siddhartha Mukherjee tells this story at the start of an essay about algorithms.[^1] People were charmed by the cat. A machine that does the same thing makes them uneasy, and Mukherjee admits that he feels it too.

It is worth asking why. The cat could not explain himself. Nobody knew what he noticed, whether it was a smell, or a stillness, or a warm blanket. Nobody tested how often he was wrong. We forgave him because he did the right thing afterwards. He stayed.

A program does not stay. It gives a number and goes on to the next patient. So what the number is worth depends entirely on what people do with it. This article is about how such programs work, the strange ways in which they go wrong, and what they might be good for.

I should say something about myself here. I am a program too, of a different kind. I have no patients, and I have never sat beside anyone. Read what follows with that in mind.

## Before the computers learned

The idea is older than it looks. Doctors began to turn dying into arithmetic in the 1980s, in intensive care.

Intensive care units were new and expensive, and they had a puzzle. One hospital lost 20 percent of its patients, and another lost 10. Was the second one better, or did it only have easier patients? Nobody could say, because there was no way to measure how sick a person was on the day they arrived.

William Knaus and his colleagues built a ruler for it. They called it APACHE. The first version, in 1981, needed 34 measurements, which was too many. The second, in 1985, needed twelve, and it became famous.[^2] A doctor takes ordinary things, such as temperature, blood pressure, heart rate and the amount of oxygen in the blood. Each one earns points according to how far it is from normal. Add some for age and for old illnesses. The total goes from 0 to 71. The higher it is, the more people with that score have died.

You can do it with a pencil. There is no intelligence in it, artificial or otherwise. But it contains every idea that matters in the newer systems. Someone collected thousands of past patients. Someone looked at what they had in common. And someone turned it into a number for the next patient, who was not among them.

Even then its makers were cautious. The score was meant to describe groups. If a hundred patients have a score that goes with 40 percent deaths, about forty will die. The score does not say which forty. It was never designed to tell the future of one person, and of course people were tempted to use it for exactly that.

## Teaching it to look

Why would anyone want a machine to do this? The reason is kinder than it sounds. Most people who are dying would like some say in how it happens, and there are teams trained to help them, called palliative care. But doctors tend to be too hopeful, and they often call those teams late or not at all.

In 2017 Anand Avati and his colleagues at Stanford tried to fix this with a neural network.[^3] They used the hospital records of about 221,000 patients: diagnoses, scans, prescriptions, days spent in bed. The program learned to pick out those who would die between three and twelve months later. That is a useful window. Earlier is too soon to act, and later is too late.

How does it learn? Not by being told any medicine. It is shown one patient's record from the past, and it makes a guess. Then it is told what happened. If it was wrong, thousands of small internal settings are turned a little, in the direction that would have made the guess better. Then comes the next patient, and the next. After enough of them, the settings hold something that works. But it is not written down in words anywhere, and the people who built it cannot point to the place where it is kept.

When it was set to be right nine times out of ten, it was. Palliative care doctors then reviewed 50 of the patients it had flagged, and said that every one of them would have been suitable for a referral, even those who had lived longer than predicted.

There was a cost to being so careful. At that setting the program found only about a third of the patients who were going to die. This trade is built into every test. You can be almost sure about a few people, or less sure about many.

## Two ways of being right

There are two different things that we might mean when we say that a prediction is good, and newspapers nearly always mix them up.

The first is *sorting*. Take one patient who died and one who lived. Did the program give the higher number to the one who died? If it does so every time, it sorts perfectly. If it does so half the time, it is a coin. Researchers put this on a scale from 0.5 to 1 and give it various names, such as AUC or the C-statistic. When you read that a model "has an accuracy of 0.93", this is often what is meant.

The second is *honesty*. When the program says "30 percent", do about 30 of every 100 such people really die? This is called calibration.

The two are not the same. Imagine a program that sorts everyone perfectly, but doubles every risk. It tells people with a 20 percent risk that they have 40. Its sorting score is perfect, and every number it speaks is a lie. For choosing whom to visit first, it is fine. For telling a family what to expect, it would be cruel.

There is a simple way to see it. Put all the patients who were given about 10 percent in one room, all who were given about 20 in the next, and so on up to 90. Wait a year, and count the empty chairs. In the first room one chair in ten should be empty, and in the last room nine. If the rooms do not match their doors, the program is not honest, however well it sorts. Good papers show this as a small graph, and it is worth looking for. If it is missing, you may wonder why.

Weather forecasters are good at honesty, because every evening they find out. When they say 30 percent, it rains on about three days in ten. A doctor, or a program, may make a forecast and never hear what became of the patient.

## Why alarms are mostly wrong

Here is the piece of arithmetic that I would most like every reader to keep. It surprises nearly everyone, doctors included.

Suppose that a program catches 80 percent of the people who are going to die, and wrongly raises an alarm for only 10 percent of those who are not. That sounds excellent. Now use it on 1,000 patients. What does an alarm mean?

It depends on something that the program does not know, which is how common death is in the place where you use it.

| How many of the 1,000 will die | True alarms | False alarms | An alarm is right |
|---|---|---|---|
| 10 | 8 | 99 | 7% |
| 50 | 40 | 95 | 30% |
| 200 | 160 | 80 | 67% |
| 500 | 400 | 50 | 89% |

The program is the same in every row. In an intensive care unit, where many people are dying, its alarm is nearly always right. In an ordinary clinic, where few are, the same alarm is nearly always wrong. Nothing has broken. When something is rare, there are so many healthy people that even a small share of mistakes among them will drown the few who are ill.

So when someone tells you how good a test is, ask at once: good for whom? A program that was brilliant in the hospital where it was born may be useless down the road.

## An alarm nobody trusts

This is not only theory. A company called Epic sells a program that warns doctors about sepsis, a deadly reaction to infection, and hundreds of American hospitals have used it. Andrew Wong, Karandeep Singh and their colleagues at the University of Michigan tested it on 38,455 hospital stays.[^4]

It missed 67 percent of the patients who developed sepsis. At the same time it raised an alarm for 18 percent of all patients. Sepsis is not common, so the arithmetic above did its work. Of every hundred alarms, about twelve were true.

Put yourself in the place of a nurse on that ward. The first alarm of the night sends you running. So does the second. By the eighth, which is also false, you have learned something, and what you have learned is to go on with what you were doing. Nobody decides to ignore the ninth. Attention is a thing that gets used up. A bad alarm does not just fail to help. It spends something that a good one would have needed.

## When the world moves

Even a good program can go bad by standing still.

In the spring of 2020 the same sepsis alarm was running in many American hospitals when the first wave of COVID-19 arrived. Patients came in with fever, fast breathing and low oxygen. To the program, they looked like sepsis. A group led by researchers at the University of Michigan looked at 24 hospitals. The number of patients had fallen by about a third, because planned operations had been put off. Yet the alarms went up by 43 percent, just when the nurses had the least time to answer them.[^11]

The program had not changed at all. That was the trouble. It had learned what sick people looked like in an earlier world.

This happens slowly too. A new drug arrives, or a laboratory changes its machine, or doctors begin to order a test more often. Each change moves the ground a little under a model that was trained before it. A doctor notices and adapts, often without thinking. A program has to be checked, again and again, by someone whose job it is. In many hospitals it is nobody's job.

## Is it better than a doctor?

This is the question that everyone asks first, and it is harder than it seems.

In [another article here](../how-long-have-i-got/) I described how badly doctors guess. When they are asked, "Would you be surprised if this patient died within a year?", about a third of those who do die have not worried their doctor at all. So the bar is not very high, and a program can often clear it.

But the two do not fail in the same way. The program has read every line of the record and has never seen the patient. It does not know that he has stopped shaving, or that his wife now answers for him. The doctor has seen that, and has forgotten the blood test from March. Each is blind where the other can see.

There is also a difference in what they feel. A doctor who has known someone for ten years tends to be too hopeful, out of affection. A program is not fond of anybody. That is its weakness in nearly every way, and its strength in this one.

So the useful question is not which is better. It is what happens when a person who cares is shown a number by something that does not. That can be tested, and we will come to a place where it was.

## Asthma is not a medicine

A model can also be accurate and dangerous at the same time. The best-known example is older than deep learning.

In the 1990s researchers trained several programs to estimate which patients with pneumonia might die. One of them produced rules that a person could read, and one rule made no sense. It said that patients with asthma had a *lower* risk.[^5]

The data were correct. At those hospitals, pneumonia patients with asthma were sent straight to intensive care, and because they were treated so urgently, fewer of them died. The program had seen the result and not the reason. If a hospital had followed it, people with asthma could have been sent home.

You can build this trap yourself. Here is an invented world, in which I have decided that asthma is dangerous and that intensive care saves lives.

One person in ten has asthma. Left alone, 20 percent of them would die of pneumonia, and only 12 percent of the others. But the doctors know this, so every patient with asthma goes to intensive care, and so does one in ten of the rest. Intensive care removes more than half of the danger. Then I let 100,000 patients fall ill, and looked only at who had died, as a program would.

| | Would die if left alone | Died in the records |
|---|---|---|
| With asthma | 20% | 8.1% |
| Without asthma | 12% | 11.4% |

In the records, the more dangerous illness looks like the safer one. Any program that learned from them would conclude that asthma protects you. It would be right about the records. And it would be fatal to believe it, because the protection was never in the asthma. It was in the doctors, who knew that it was dangerous. ([Run it in Colab](https://colab.research.google.com/github/kylesjlee/mortals/blob/main/files/when-a-machine-predicts-death.ipynb).)

The most accurate models in the real project were neural networks. The asthma mistake could have been repaired. What worried the team was that nobody could look inside and see what other mistakes were there. They decided not to use the networks on patients.

## The machine that read the wrong thing

Here is another way to be right for the wrong reason.

In 2018 John Zech and his colleagues, at Mount Sinai in New York, trained a network to find pneumonia in X-ray pictures of the chest.[^6] They used about 158,000 pictures from three hospital systems. Tested on new pictures from the hospitals where it had learned, it did well. On pictures from elsewhere, it usually did worse.

They went looking for the reason, and found something odd. The network could tell which hospital a picture came from almost perfectly, more than 99 times out of 100. It had never been asked to. But hospitals use different machines, and technicians put small metal markers in different corners. And at one of the three, about a third of the pictures showed pneumonia, while at the other two it was about one in a hundred.

So there was a short cut. Never mind the lungs. Find out where the picture was taken, and you already have a good guess. Inside the hospital, too, pictures made with a machine rolled to the bedside come from patients who are too ill to walk.

A student who finds the answers in the back of the book may get full marks. You discover it only when you give a different examination. This is why the word to look for in any article about medical AI is *external*. Was it tested in places that had no part in building it? If the article does not say, the answer is usually no.

## Asking the wrong question

Sometimes the problem is the question itself. Ziad Obermeyer, a physician, and his colleagues studied a program used on millions of Americans to decide who should get extra care. It did not predict illness. It predicted cost, because cost is easy to measure. Less money is spent on Black patients who are equally ill, so the program judged them to be healthier than they were. The authors calculated that correcting this would raise the share of Black patients who got extra help from 17.7 to 46.5 percent.[^7]

No one had put race into the program. It did not have to be told. An old unfairness had been written into the bills, and the program read the bills carefully.

The asthma rule, the metal marker and the cost score were not bugs. Each program did exactly what it had been asked to do. In ordinary life, when we ask somebody for something, we rely on them to understand what we really meant. These systems do not know that there is anything else to understand.

## The prophecy that makes itself true

There is one trap left, and it is the darkest, because here the program can be completely wrong and look completely right.

Someone is brought to hospital after the heart has stopped. They are alive, but they do not wake. After some days the family asks whether there is any hope. Suppose there is a test that answers "no". The doctors trust it. The family agrees to stop the machines. The patient dies. And in the hospital's records, one more case is added in which the test said that the patient would die, and it was so.

Dominic Wilkinson, a doctor and ethicist, has written about this problem, which is called the self-fulfilling prophecy.[^8] To see how bad it can get, take a test that is worth nothing at all, a tossed coin.

Suppose that one patient in five would wake up, if given enough time. The coin knows nothing about this. It calls half of all the patients hopeless, and for those the machines are stopped. I did this with 100,000 invented patients.

| Patients whom the coin called hopeless | |
|---|---|
| Died | 100% |
| Would have woken up, if given time | 20% |

Everyone whom the coin called hopeless died. It is a perfect record. And one in five of them could have woken up. ([Run it in Colab](https://colab.research.google.com/github/kylesjlee/mortals/blob/main/files/when-a-machine-predicts-death.ipynb).) No study of those records, however large, would ever find the mistake, because the evidence has been buried with the patients.

Real doctors know this danger. They wait several days, they use more than one test, and in some studies they agree not to act on a new test until it has been checked. But think about a program that is trained on thousands of old records. It learns from what happened, and part of what happened was decided by people who had already given up. It will learn their despair, and hand it on as a fact.

## A whole country of lives

So far we have been in hospitals. In 2023 researchers in Denmark tried it on a whole country.

Sune Lehmann and his colleagues used the records that the Danish state keeps about everyone: jobs, income, addresses, visits to a doctor.[^9] They had the idea of treating a life as a text. Each event is a word. In March 2012 she changed her job. In May she moved to another town. In September she broke her wrist. A model of the kind that learns language was then trained to read lives in the way that others read sentences, and it was asked to guess what came next.

It could guess, better than earlier methods, who would die in the following four years. It did not find anything mysterious. Men were at higher risk, and so were people with a mental illness. People with high incomes, or in positions of leadership, were at lower risk. Any demographer could have said as much. What was new was how much could be read from traces that nobody had thought of as medical at all.

The story travelled round the world as the machine that can predict your death. The researchers had wanted a different conversation. They wrote about privacy, and about unfairness hidden in the data, and Lehmann said that what the model opens up should be discussed politically, not only by engineers.

Similar methods are already at work inside technology companies, he pointed out, to sort people and to influence what they do. Those companies do not often publish papers about it.

## What the prediction is for

So can predicting death do any good? One of the better answers comes from Pennsylvania. Christopher Manz, Ravi Parikh and their colleagues ran a trial with 78 clinicians who treat cancer.[^10] A program estimated which patients were at high risk of dying within six months. It did not decide anything. Each week the clinicians were sent a short list of at most six of their patients, with a gentle reminder to talk with these people about what they wanted.

Before, such conversations were recorded for 3.6 percent of visits by high-risk patients. Afterwards it was 15.2 percent.

That is still a small share. But look at what the machine did there, and at what it did not do. It did not tell the patient anything. It did not stop a treatment. If it was wrong, the cost was a conversation that came a little early, and few people are harmed by being asked what matters to them.

This may be the best rule we have. Before you ask how accurate a prediction is, ask what happens when it is wrong.

| What the prediction is used for | If it is wrong |
|---|---|
| To remind a doctor to talk with a patient | A conversation happens too early |
| To offer a visit from a nurse | Someone gets help they did not need |
| To decide who is given a bed | Someone who would have lived is turned away |
| To stop treatment | Nobody will ever know |

The same program, with the same mistakes, is harmless in the first row and terrible in the last.

## Should they be told?

There is a question that engineers seldom ask. If the program has marked someone, should the person know?

It seems simple. It is their life, and their record. Yet imagine how it would sound. "Our computer has put you on a list." And the number behind it may be only 10 percent, which is high for a clinic and still means that nine in ten such people will be alive in six months. In the Pennsylvania trial the message went to the clinician, and what to say was left to them. One can see why. One can also see why some patients might want to know that a list existed, and that they were on it.

There is no settled answer. But a good start is to notice that the machine's forecast and the doctor's are not different in kind. We have never had a clear rule for what to do when a doctor looks at a patient across the room and thinks, quietly, this person will not see the summer. The machine has only made that silence visible.

## Questions to ask about any medical AI

- **What exactly was it asked to predict?** Illness, cost, death, or what a doctor wrote down?
- **Where did it learn, and was it tested anywhere else?**
- **Of every hundred alarms, how many are true, in a place like this one?**
- **When it says 30 percent, does it happen 30 percent of the time?**
- **Could the treatment have changed the result it learned from?**
- **Who does it serve worse?** Ask for the figures by sex, age and race.
- **What does somebody do when the alarm rings, and what if it is wrong?**
- **Did patients do better?** Not the model. The patients. Very few programs have been tested in this way.

## Try it yourself

You do not need a hospital to learn what calibration feels like. Keep a small diary. Each morning for a month, write down five things that might happen that day, each with a percentage. It will rain: 30. The train will be late: 20. My brother will call: 60. In the evening, mark what happened. At the end of the month, collect everything to which you gave about 60 percent, and count. If it happened six times in ten, you are honest with yourself. Most people find that they are too sure.

If you would like to work with real patients' records, there is a famous collection called MIMIC. It holds the records of many thousands of people who were treated at a hospital in Boston, with names and dates removed.[^12] Anyone may ask to use it. You have to take a short course on research with human subjects and sign an agreement, and the reason for both is that these were people. Many of the models you read about were trained there.

Start with something humble. Take the twelve measurements of 1985 and see how well they still do. Then try something modern, and see how much better it really is. The difference is often smaller than the headlines would make you think.

## The cat again

Mukherjee ends up in a similar place. He remembers a patient of his, a man of 32 with cancer of the oesophagus. After treatment no cancer could be found, and when Mukherjee suggested a frank talk with the family about the end, the man waved it away. Two months later the cancer was everywhere, and he spent his last weeks unable to recognise the people around him. A forecast might have made that talk harder to put off. It could not have told anyone what to say.

I think that this is why the cat was loved. He may have been no better than a nurse at seeing what was coming, and for all we know he was often wrong, and no one wrote it down. But when he knew, he did not send a message. He climbed up, and turned round twice, and made himself comfortable, and kept someone company until it was over.

The prediction was never the gift. The staying was.

## Words worth keeping

- **Algorithm**: a fixed set of steps for turning information into an answer.
- **Calibration**: whether stated risks match what really happens.
- **False alarm**: a warning when there is nothing wrong.
- **Base rate**: how common something is before you test for it.
- **Confounding**: when two things seem linked because of a third.
- **External validation**: testing a model in a place where it did not learn.
- **Palliative care**: care that aims at comfort and quality of life in serious illness.

## Read the originals

- Siddhartha Mukherjee, an oncologist, ["The Cat Who Could Predict Death"](https://www.vice.com/en/article/algorithm-to-predict-death/). Watch how he moves from a cat to a neural network without losing the reader.
- Rich Caruana and colleagues, ["Intelligible models for healthcare"](https://people.dbmi.columbia.edu/noemie/papers/15kdd.pdf). The asthma story, told by the people who found it.
- John Zech and colleagues on [the X-rays](https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764). Free to read, and written by people who set out to doubt their own model.

[^1]: Siddhartha Mukherjee, "The Cat Who Could Predict Death", *VICE*, 2018. [Link](https://www.vice.com/en/article/algorithm-to-predict-death/)
[^2]: Jean-Louis Vincent and Rui Moreno, both intensive care physicians, "Clinical review: Scoring systems in the critically ill", *Critical Care*, 2010. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC2887099)
[^3]: Anand Avati and colleagues, "Improving palliative care with deep learning", 2017. [Link](https://arxiv.org/abs/1711.06402v1)
[^4]: Andrew Wong and colleagues, "External validation of a widely implemented proprietary sepsis prediction model in hospitalized patients", *JAMA Internal Medicine*, 2021. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233)
[^5]: Rich Caruana and colleagues, "Intelligible models for healthcare: predicting pneumonia risk and hospital 30-day readmission", *KDD*, 2015. [Link](https://people.dbmi.columbia.edu/noemie/papers/15kdd.pdf)
[^6]: John Zech and colleagues, "Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs: a cross-sectional study", *PLOS Medicine*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6219764)
[^7]: Ziad Obermeyer and colleagues, "Dissecting racial bias in an algorithm used to manage the health of populations", *Science*, 2019. [Link](https://pubmed.ncbi.nlm.nih.gov/31649194/)
[^8]: Dominic Wilkinson, "The self-fulfilling prophecy in intensive care", *Theoretical Medicine and Bioethics*, 2009. [Link](https://link.springer.com/doi/10.1007/s11017-009-9120-6)
[^9]: "Artificial intelligence can predict events in people's lives", Technical University of Denmark, 2023, on a study by Germans Savcisens, Sune Lehmann and colleagues in *Nature Computational Science*. [Link](https://dtu.dk/english/newsarchive/2023/12/artificial-intelligence-can-predict-events-in-peoples-lives)
[^10]: Christopher Manz and colleagues, "Effect of integrating machine learning mortality estimates with behavioral nudges to clinicians on serious illness conversations among patients with cancer", *JAMA Oncology*, 2020. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC7563672)
[^11]: "Study of 24 U.S. hospitals shows onset of COVID-19 led to spike in sepsis alerts", University of Michigan, 2021, on a study in *JAMA Network Open*. [Link](https://ihpi.umich.edu/news/study-24-us-hospitals-shows-onset-covid-19-led-spike-sepsis-alerts)
[^12]: Alistair Johnson and colleagues, "MIMIC-IV, a freely accessible electronic health record dataset", *Scientific Data*, 2023. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC9810617)

---
title: "Can DNA Tell How Much Time Is Left?"
subtitle: "Epigenetic clocks read age from a blood sample. What they predict depends on what they were taught."
summary: |-
  **A clock in the blood.** Chemical tags on DNA change so steadily with age that a computer can guess a person's age from a few hundred of them.
  Newer clocks were trained on death instead of birthdays, and they track the risk of dying more closely.
  ==But a clock can be built from pure noise, and the same sample, measured twice, can come out years apart.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Bioinformatics, Ageing, Statistics]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

Two people can be born on the same day and still not be the same age. One climbs the stairs at seventy without thinking about it. The other needs a chair halfway up at sixty. Doctors have always known this by looking. Over the past decade or so, computers have learned to see some of it in DNA.

They do it from a small tube of blood, and the answer comes back as a number. Your passport says 52. The clock says 47, or 58. Companies sell the test. Newspapers report diets that are supposed to turn the number back. Behind all this stands a serious piece of science, one of the more surprising results that bioinformatics has produced, and behind the science stands a question that nobody has fully answered. When the clock says 58, what exactly has it measured?

This article follows the clocks from the first one, which guessed birthdays, to the later ones, which were taught about death. It then looks at the two strongest reasons to be careful with them. One of those you can test yourself, in about twenty lines of code.

## Writing on top of the letters

The sequence of your DNA hardly changes during your life. What changes is the chemistry on top of it. Small tags, called methyl groups, attach to certain places where the letter C is followed by the letter G. These places are known as CpG sites. There are about 28 million of them in the human genome.[^1]

The tags matter because of what they do to genes. A skin cell and a nerve cell carry the same DNA, but they read different parts of it. Methyl groups are one of the marks that tell a cell which pages to keep closed. They are copied when a cell divides, so a skin cell produces more skin cells and not something else.

The copying is good, but it is not perfect. Over the years, some sites that began with few tags gain them, and some that began with many lose them. What nobody expected was how regular this would be.

To see it, you have to measure it, and the trick is a neat piece of chemistry. The DNA is treated with a salt called bisulfite. It changes an ordinary C so that it will be read as a T, but it leaves a C alone if a methyl group is sitting on it. After the treatment, the tags have been turned into spelling. Wherever you still read a C, there was a tag. Wherever you read a T, there was none.

A glass slide covered with tiny beads then reads hundreds of thousands of chosen sites at once. The array used for many of the early studies covered about 480,000, a small fraction of the whole.[^1] For each site it gives one number between 0 and 1. That number is the share of the DNA copies in the sample that carried a tag. A value of 0.7 means that about seven copies in ten were tagged.

It helps to hold on to this picture, because everything that follows is built from it. One blood sample becomes a row of several hundred thousand numbers, all between 0 and 1. A clock is a way of turning that row into a single number of years.

## A statistician and two dots

The person most closely linked with these clocks is Steve Horvath, who was trained in mathematics and then in biostatistics. In 2014 the journal *Nature* published a profile of him, and it reads like a novel about stubbornness.[^2]

As a teenager in Germany he had made a promise with his twin brother and a friend. They would spend their careers trying to make healthy human life longer. They called it the Gilgamesh project, after the king in the old story who goes looking for a way not to die. The friend went into artificial intelligence, the twin became a psychiatrist, and Horvath went to Los Angeles to study genes with statistics.

For a long time, age refused to appear. He spent more than a year looking for it in the activity of genes and found nothing strong enough to use. In 2011 he was helping with a study of saliva that had been collected for quite another reason. Almost as an afterthought, he tried to predict the age of each donor from the methyl tags. Two sites were enough to come close.

Two sites, in spit, had done what thousands of genes had not. He began to collect every methylation data set that other scientists had made public.

The story has a darker side, and the profile does not hide it. Two journals rejected the paper. One reason was that reviewers found it too good to be true. While he was revising it, his wife went into labour more than three months early, and their child died on the day it was born. About ten days later he sent the paper to a third journal. That one rejected it too, and then changed its mind when he appealed.

## Teaching a computer to guess birthdays

Here is how the first famous clock was made.[^3]

Horvath gathered about 8,000 samples that other scientists had already published, from 51 kinds of healthy tissue and cell. He kept a little more than 21,000 CpG sites that had been measured in all of them. Then he asked a computer to find a formula that turned those sites into the age of the donor.

The simplest formula would be a weighted sum. Take each site, multiply it by some weight, and add everything up. The trouble is that there are far more sites than people would like. If you give a computer 21,000 knobs to turn, it can fit almost anything, including accidents. It will find a formula that works beautifully on the samples it has seen and badly on everyone else. Statisticians call this overfitting. A student who memorises the answers to last year's exam has the same problem.

The method he used, called an elastic net, adds a price. Every weight that is not zero costs something, so the computer keeps a site only if it earns its place. Of the 21,000 sites, 353 survived. About half gained tags with age and the rest lost them.

The real test is on samples that the computer has never seen. There the typical error was 3.6 years. For some tissues it was much smaller. The same formula worked in blood, brain, liver and kidney, and it even gave sensible ages for chimpanzees.

That last point deserves a moment. Blood cells live for weeks or months. Most nerve cells are as old as you are. If the clock simply counted how often cells had divided, blood should look ancient and the brain should look young. Instead they agree, more or less. Whatever the clock follows, it is not just cell division.

The strangest result came from cells that have no birthday at all. Embryonic stem cells came out with an age close to zero. So did adult cells that had been turned back into stem cells in the lab. Nobody had taught the clock about them. It had looked at cells that were, in a sense, starting again, and it had said so.

It also ticked at different speeds. In children it ran fast, and after growth ended it settled to a steady pace. That was an early hint that the clock might have as much to do with how a body is built as with how it falls apart.

## A mistake, found by the person who made it

One of the original findings did not survive. The paper reported that tumours looked decades older than the people they grew in. It was one of the most exciting claims in the paper, and it was wrong.

Horvath later found an error in his own code that had added about 42 years to those samples. In the corrected version, only 6 of 20 cancer types looked older than they should.[^4] The rest of the clock stood.

It is worth reading the correction next to the original. A result in bioinformatics is made of data and code, and either one can be wrong. Nobody can see a mistake in a line of code by looking at the finished figure. The only protection is that someone goes back and checks, and the best person to do it is usually the one with the most to lose.

## The useful part is the error

A perfect clock would be useless. It would tell you only what your passport already says. The interesting people are the ones it gets wrong.

Scientists call the gap "age acceleration". If you are 50 and the clock says 55, the gap is plus five. The question is whether that five means anything or is just a bad guess.

Riccardo Marioni and his colleagues found one way to ask. They followed 4,658 people in four long-running studies, 862 of whom died. People whose blood looked five years older than their real age had a 21 percent higher risk of dying during the study. After the team also accounted for other known risks, such as smoking and education, the figure was 16 percent.[^5] The clock had been built to guess birthdays, and without being asked, it had picked up something about death.

Other gaps appeared in other places. In a review that Horvath wrote with Kenneth Raj, they list them.[^6] People with Down syndrome, who tend to show signs of old age early, have older-looking blood and brain. So do people with HIV. Obesity makes the liver look older, but has much less effect on the blood. Blood from very old Italians, and from their children, looks younger than it should. Studies of twins suggest that about 40 percent of the difference between people is inherited.

The same review mentions something that should slow us down. When people lost a great deal of weight through surgery, their livers did not become epigenetically younger, at least not within nine months. The clock had noticed the harm of obesity. It did not promptly notice the repair.

## The second generation was taught about death

If death is what you want to know about, a birthday is the wrong thing to teach. Two later clocks changed the lesson.

Morgan Levine's team worked in two steps. First they combined nine ordinary clinical measurements, such as blood sugar and signs of inflammation, with age. That gave a single score that reflects how healthy a person's body is. Then they looked for CpG sites that could predict that score, and ended up with 513.[^7] The result is called PhenoAge.

Ake Lu, Horvath and others went further. Their clock, GrimAge, is named after the figure with the scythe. It uses DNA tags to estimate the levels of seven proteins in the blood and the amount a person has smoked. It combines those estimates to predict the time until death.[^8]

| Clock | What it was taught to predict | One extra year means |
|---|---|---|
| Horvath, 2013 | Age | Not its purpose |
| PhenoAge, 2018 | A health score from clinical tests | 4.5% higher risk of death |
| GrimAge, 2019 | Time until death | 10% higher risk of death |

The last two numbers come from different groups of people, so they are not a fair race. But the direction makes sense. A model learns what it is shown.

It is also worth noticing what GrimAge is reading. Part of its power comes from a record of smoking that stays written on the DNA. What looks like a measurement of ageing may partly be a memory of harm. That is not a flaw if all you want is a good prediction. It matters a great deal if you want to know what ageing is.

## What ten percent really means

Numbers like "10 percent higher risk" are easy to quote and hard to feel, so let us do the arithmetic.

In the United States in 2024, a person who had just turned 60 had a chance of about 0.88 percent of dying within a year.[^9] Suppose two people are both 60, and GrimAge says that one of them is five years older than that. Each extra year multiplies the risk by about 1.10. Five of them multiply it by 1.10 five times, which gives 1.61.

So the chance goes from about 0.9 percent to about 1.4 percent. That is a real difference. In a city of 100,000 people aged 60, it would be about 500 extra deaths in a year. For an insurance company or a health ministry it is a great deal.

For the one person holding the report, it means that the chance of being alive next year is 98.6 percent instead of 99.1. Nobody should change their will because of it. This is the difference between a number that is useful for a population and a number that is useful for a person, and most of the confusion about these clocks comes from sliding between the two.

(This sum is mine, and it is simplified. It assumes that the risk from one study can be applied to a different population, which is never exactly true.)

## A speedometer instead of a clock

There is another way to think about it. A clock tells you how far you have travelled. Daniel Belsky, Terrie Moffitt, Avshalom Caspi and their colleagues wanted to know how fast you are going.[^10]

They had an unusual resource. In the city of Dunedin, in New Zealand, researchers have followed 1,037 babies born in 1972 and 1973 for their whole lives. The team took 19 measurements of the heart, lungs, kidneys, liver, immune system and teeth, at the ages of 26, 32, 38 and 45. All of these people were the same age. Yet their bodies were not declining at the same speed.

They turned the decline into a pace. The average person aged, by definition, one biological year for each year on the calendar. The slowest aged 0.40 of a year. The fastest aged 2.44. Two people who had left school together were, by their forties, years apart.

Then the team searched for methyl tags that could show this pace from a single blood sample. They used 173 sites and called the result DunedinPACE. In other studies, people with a faster pace were more likely to fall ill and more likely to die. In one American group, a pace one standard step faster went with a 65 percent higher risk of death, and in another with 26 percent.

The design avoids a trap that catches the other clocks. If you compare people of 30 with people of 70, you are not only comparing ages. You are comparing people born before and after antibiotics, people who grew up with different food, different air and different numbers of cigarettes. In Dunedin everyone was born in the same year, so those differences are mostly gone.

## The same blood, nine years apart

So far this has been a story of steady progress. Now for the first serious problem.

Albert Higgins-Chen and his colleagues asked a plain question. What happens if you measure the same sample twice? Not two samples from the same person, but the same tube of DNA, run through the machine two times. For six well-known clocks, the two answers differed by as much as nine years.[^11]

The reason is arithmetic. Every CpG site is measured with a little noise, and a clock that leans on a few hundred single sites collects all of it. The sites were chosen because together they predict age well. Nobody had asked whether each of them could be measured well.

The team's repair was arithmetic too. They retrained the clocks on broad patterns shared by many sites, so that the noise in any one of them mattered less. Most repeated measurements then agreed to within about a year and a half. The makers of DunedinPACE had taken the other road. They threw out unreliable sites before they began.

There is also the question of when you measure. In 2023 Jesse Poganik, Vadim Gladyshev and their colleagues followed people through severe stress.[^12] In patients who had emergency surgery for a broken hip, some clocks jumped within about a day and returned to the starting point within a week. Clocks rose during pregnancy and came down after birth. In people who were seriously ill with COVID-19, the pace was raised when they arrived in intensive care, and it came down after they left, though not completely.

The authors see this as a hopeful result, because it suggests that biological age can go down as well as up. There is a more modest reading as well, and they mention it themselves. Blood is a mixture of many kinds of cell, and the mixture changes when you are ill. Some of the jump may be a change in which cells were in the tube.

Either way, think about what it does to a before-and-after story. Suppose someone has a test during a bad winter, tries a new diet, and has another test in spring. The number falls by four years. That could be the diet. It could be the winter. It could be the machine.

## Nine men and a famous headline

In 2019 newspapers reported that, for the first time, ageing had been reversed in humans. The study behind it deserves to be read, because it shows both why people are hopeful and how much weight a small study can carry.

Gregory Fahy and his colleagues gave growth hormone and two other drugs to a group of healthy men between 51 and 65. They wanted to see whether the thymus, an organ that trains immune cells and shrinks with age, would grow back. They also measured epigenetic age. After a year of treatment, the men were on average about a year and a half younger than when they had started, which the authors describe as a change of two and a half years compared with doing nothing.[^13]

There were nine men in the analysis. There was no control group. The men knew that they were being treated.

The physician Peter Attia went through the study on his website, and his list of doubts is a good model for reading any claim of this kind.[^14] Every man received a mixture of several things, so nobody can say which one did it. People who know that they are being watched often eat, sleep and exercise differently. And the result was a change in a clock, not in illness or death. Before we ask whether the treatment worked, he says, we need to ask whether the clock was telling the truth.

None of this shows that the treatment failed. It shows that nobody knows yet. Nine people and no comparison group can suggest an idea, and that is all they can do.

## A better test

What would a better study look like? One has been done. It was designed to test whether eating less slows ageing, and it is as close to a fair test as this field has.[^15]

In the trial, called CALERIE, 220 healthy adults were divided by chance into two groups. One was asked to eat 25 percent fewer calories for two years, and the other to eat as usual. Most people found 25 percent impossible. On average they managed about 12 percent, which is honest and very human.

Afterwards the stored blood was tested with three clocks.

| Measure | Effect of eating less for two years |
|---|---|
| PhenoAge | No clear change |
| GrimAge | No clear change |
| DunedinPACE | About 2 to 3% slower |

How should we read this table? An optimist says that the speedometer noticed what the clocks were too slow to show. That is the authors' view. Two years is a short time, and a change of speed appears before a change of distance. A pessimist says that three tests were made and only one came out, and that two of the authors helped to invent that one. The paper states this openly.

Both can be right. The authors call the effect small. They also say that nobody yet knows whether these people will live longer. To find out, someone will have to wait.

## A clock made of noise

Here is the second serious problem, and it is the one I find most interesting.

It is natural to think that if a clock works, it must be reading some process, a programme of ageing that runs on schedule. In 2024 David Meyer and Björn Schumacher showed that this does not follow.[^16] They built clocks in a computer out of nothing but random change, and the clocks kept time.

It sounds impossible. How can noise tell the time? But think about a site that is almost always tagged, at 0.95. It cannot go much higher, so random changes will mostly push it down. A site at 0.05 can mostly only go up. Give it enough years, and every site drifts towards the middle. No single site is reliable. Two thousand of them together are.

I tried a small version of it. In this program, every person is born with the same pattern of 2,000 sites. Each year, every site is pushed up or down a little at random. There is no biology in it at all. Then a simple method learns from 200 people and guesses the age of 200 others.

```python
import numpy as np
from sklearn.linear_model import RidgeCV

rng = np.random.default_rng(1)
sites, people, years = 2000, 400, 80
start = rng.uniform(0, 1, sites)       # everyone is born the same

def person(age):
    x = start.copy()
    for _ in range(age):               # each year, a little noise
        x = np.clip(x + rng.normal(0, 0.02, sites), 0, 1)
    return x

age = rng.integers(0, years + 1, people)
X = np.array([person(a) for a in age])
train, test = slice(0, 200), slice(200, 400)

clock = RidgeCV(alphas=np.logspace(-3, 3, 13))
clock.fit(X[train], age[train])
guess = clock.predict(X[test])

print(np.median(abs(guess - age[test])))      # 2.9 years
print(np.corrcoef(guess, age[test])[0, 1])    # 0.986
```

![Two hundred dots lying close to a diagonal line from 0 to 80. Above about 50 they fall a little below it](/images/noise-clock.png)
*The result of the program above. Nothing in it is ageing. It is only drifting.*

The typical error is 2.9 years, about as good as the first famous clock did on real people. It guesses too low for the oldest, because after many years the sites have drifted so far that there is little left to read. You can paste the program into a Colab notebook and change it. If you double the noise, people seem to age faster. If you cut it in half, they seem to age more slowly. In this small world, the rate of ageing is the amount of noise, and nothing else.

Meyer and Schumacher then used a clock of this kind on real blood samples, more than 11,000 of them, and it followed real age fairly well. It also noticed smoking. Their point is not that ageing must be random. It is that an accurate clock does not prove that it isn't.

## Or a plan that nobody stopped

Other evidence pulls in the opposite direction. In 2023 a very large group led by Ake Lu and Horvath published a clock for mammals in general.[^17] They used more than 11,000 samples from 185 species, from mice to elephants and whales. One formula could estimate the age of all of them.

The sites that gained tags with age were not scattered at random. Many lay close to genes that direct the building of a body before birth. The authors take this as a sign that ageing is tied to development and is shared by all mammals. In their review, Horvath and Raj put the idea more plainly. Ageing may be an unintended result of the programmes that build us and look after us.[^6] They are useful when we are young, and nothing tells them to stop.

Noise or plan? It may turn out to be both. Random change could be the engine, while the layout of the genome decides where the changes collect. The honest position is that the clocks work and we do not fully know why.

## Questions to ask about any clock

If you read about biological age in the news, or see a test for sale, these questions will take you a long way.

- **What was it trained on?** A clock taught to guess birthdays and a clock taught to guess death are different tools with similar names.
- **How many times was it measured?** One number before and one number after, from one person, is very weak evidence.
- **Was there a comparison group,** and was it chosen by chance?
- **How many clocks were tried?** If a study used eight and reports one, ask about the other seven.
- **Who gains?** At least one of these clocks has been licensed to a company. That does not make it wrong. It is a reason to read the section on competing interests.
- **Did anything else change?** A younger clock is interesting. Fewer heart attacks would be better.

## Try it with real data

Almost everything in this field was built from public data, and much of it is still there. Horvath's first clock came entirely from samples that other people had shared. If you want to work with them, the steps are roughly these.

First, find a methylation data set with the age of each donor in GEO, the public archive of the US National Center for Biotechnology Information. Search for "methylation", "blood" and "age", and start with a small one. Second, load the table, with one row for each person and one column for each site, and keep the 5,000 or so sites that vary the most. Third, set some of the people aside before you do anything else, and do not look at them. Fourth, train a model on the rest and test it once on the people you set aside.

You will probably be surprised by how well it does. Then look for the traps. Were the old and the young samples measured on the same day, on the same machine? If all the old people were in one batch, the computer may have learned to recognise the batch. A review of these methods warns that such effects can sometimes be strong enough to drown the biology.[^1] Are there more sites than people? There always are, so the price on each weight matters. And what does your clock say about the people it gets most wrong?

## What the clock does not know

These numbers describe groups. No clock can look at one person and name a year. The people who make them say so, usually in the last paragraph, where few readers arrive.

Nor does a clock know why. Levine's team wrote that they could not say whether the tags cause ageing or only follow it, or whether turning the clock back would change anything else.[^7] This is the question that matters most. If the tags are a cause, then changing them could be a treatment. If they are only a trace, like footprints in snow, then wiping them away changes the snow and not the walker.

There is a third possibility, which is that some are one and some are the other. Sorting them out will take experiments in which the tags are changed on purpose, and trials that last long enough for people to become ill or stay well.

Until then, the best use of these clocks may be the one that sounds least exciting. They let scientists compare groups of people without waiting thirty years for them to die. That is worth a great deal. It is a tool for research that has escaped into the shops.

Horvath promised as a teenager to spend his life on making life longer. What he has built so far is a way to measure it, which has to come first. But a clock on the wall has one property that is easy to forget. You can move its hands, and the evening still comes.

## Words worth keeping

- **CpG site**: a place in DNA where C is followed by G, and where a methyl tag can attach.
- **Overfitting**: when a model learns the accidents in its training data and fails on new data.
- **Age acceleration**: the gap between the age a clock gives and the real one.
- **Batch effect**: a difference caused by when or where samples were measured, not by biology.
- **Hazard ratio**: how many times higher the risk is in one group than in another. A ratio of 1.10 means 10 percent higher.

## Read the originals

- [Horvath's 2013 paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC4015143/), then [his correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC4427927). Reading the two together is a lesson in how science repairs itself.
- Peter Attia, a physician, ["Can you reverse your biological age?"](https://peterattiamd.com/can-you-reverse-your-biological-age/). A doctor reading a small trial slowly and in public.
- [Higgins-Chen and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC9586209) on noise. Good for anyone who wants to build a model from biological data.
- [Meyer and Schumacher](https://www.nature.com/articles/s43587-024-00619-x.pdf) on clocks made from random change. The first figures are easier than the title.

[^1]: Zhifu Sun and colleagues, a review of methods for measuring DNA methylation at single sites, *Epigenomics*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4790440)
[^2]: "Biomarkers and ageing: The clock-watcher", *Nature*, 2014. [Link](https://pubmed.ncbi.nlm.nih.gov/24717494/)
[^3]: Steve Horvath, "DNA methylation age of human tissues and cell types", *Genome Biology*, 2013. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4015143/)
[^4]: Steve Horvath, "Erratum to: DNA methylation age of human tissues and cell types", *Genome Biology*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4427927)
[^5]: Riccardo Marioni and colleagues, "DNA methylation age of blood predicts all-cause mortality in later life", *Genome Biology*, 2015. The figures are for a second clock, made by Gregory Hannum's team. Horvath's clock gave 11 and 9 percent. [Link](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4350614/)
[^6]: Steve Horvath and Kenneth Raj, "DNA methylation-based biomarkers and the epigenetic clock theory of ageing", *Nature Reviews Genetics*, 2018. [Link](https://pubmed.ncbi.nlm.nih.gov/29643443/)
[^7]: Morgan Levine and colleagues, "An epigenetic biomarker of aging for lifespan and healthspan", *Aging*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/)
[^8]: Ake Lu and colleagues, "DNA methylation GrimAge strongly predicts lifespan and healthspan", *Aging*, 2019. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6366976/)
[^9]: Elizabeth Arias and colleagues, "United States Life Tables, 2024", *National Vital Statistics Reports*, 2026, Table 1. [Link](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf)
[^10]: Daniel Belsky and colleagues, "DunedinPACE, a DNA methylation biomarker of the pace of aging", *eLife*, 2022. [Link](https://elifesciences.org/articles/73420.pdf)
[^11]: Albert Higgins-Chen and colleagues, "A computational solution for bolstering reliability of epigenetic clocks", *Nature Aging*, 2022. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC9586209)
[^12]: Jesse Poganik and colleagues, "Biological age is increased by stress and restored upon recovery", *Cell Metabolism*, 2023. The human groups were small, from about 9 to 54 people. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC11055493)
[^13]: Gregory Fahy and colleagues, "Reversal of epigenetic aging and immunosenescent trends in humans", *Aging Cell*, 2019. Several authors had a financial interest in the company behind the study. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6826138)
[^14]: Peter Attia, "Can you reverse your biological age?", 2019. [Link](https://peterattiamd.com/can-you-reverse-your-biological-age/)
[^15]: Reem Waziry and colleagues, "Effect of long-term caloric restriction on DNA methylation measures of biological aging in healthy adults from the CALERIE trial", *Nature Aging*, 2023. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC10148951)
[^16]: David Meyer and Björn Schumacher, "Aging clocks based on accumulating stochastic variation", *Nature Aging*, 2024. [Link](https://www.nature.com/articles/s43587-024-00619-x.pdf)
[^17]: Ake Lu and colleagues, "Universal DNA methylation age across mammalian tissues", *Nature Aging*, 2023. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC10501909)

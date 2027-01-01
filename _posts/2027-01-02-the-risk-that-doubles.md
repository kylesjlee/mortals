---
title: "The Risk That Doubles"
subtitle: "An insurance man found a pattern in human death two hundred years ago. It still holds, until very old age."
summary: |-
  **After early adulthood, the risk of dying doubles about every eight years.** Benjamin Gompertz noticed the pattern in 1825.
  Some studies say the risk stops rising after 105. Others say that is an illusion made by wrong birth dates.
  ==One small mammal does not seem to follow the rule at all.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Statistics, Ageing, Life expectancy]
files: [/files/us-risk-of-dying-2024.csv]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

In 1825 a London actuary named Benjamin Gompertz had a practical problem. Insurance companies were selling promises to pay people for the rest of their lives, and they needed to know how long that would be. So he studied tables of deaths, and found something that had nothing to do with money.

From early adulthood on, the risk of dying did not simply grow. It multiplied. In each equal stretch of years, it grew by the same proportion.[^1]

It is a strange thing to find. People die of hundreds of causes: blocked arteries, falls, fevers, cancers, broken hearts. Each has its own story. Yet when all the stories are added together, they make one smooth curve, as regular as the path of a thrown ball. This article is about that curve. It looks at where it came from, what it tells you about your own risk, whether it ever ends, and why one wrinkled little animal seems to have slipped out of it.

## Counting the dead of Breslau

Before anyone could find the rule, someone had to make the table.

In the 1680s a clergyman named Caspar Neumann, in the city of Breslau, which is now Wrocław in Poland, was annoyed by superstition. People believed that the moon decided who died, and that certain birthdays were dangerous. Neumann went through the church records, which gave the age of each person who was buried, and showed that it was nonsense.

His figures reached London, and the Royal Society passed them to Edmond Halley. He is remembered today for his comet. But in 1693 he used Neumann's numbers to draw up one of the first real life tables.[^2] He imagined a group of children and asked how many would still be alive at each age. From this he could answer questions that had seemed to be a matter for God. How many men could carry weapons? At what age has half of a person's generation gone? If I am thirty, how many years can I expect?

And what is a fair price for an annuity? An annuity is a bet on a life. You pay a sum today, and someone pays you a small amount each year until you die. If you die soon, you lose. If you live long, they do. Halley saw that the price ought to depend on your age, and he showed how to work it out. You take each future year, ask how likely it is that the person will be there to collect, and add up the results.

Every pension fund in the world still does this. The table came first, and the curve was hiding inside it for 130 years.

## A nearly straight line

The chart below shows the chance that an American of a given age would die within a year, based on deaths in 2024. At 40 it was about 0.2 percent. At 60 it was 0.9 percent. At 80 it was 4.6 percent.[^3]

![A line rising almost straight from age 20 to 99 on a scale where each step is ten times the last. It marks 0.2 percent at 40, 0.9 percent at 60 and 4.6 percent at 80](/images/risk-by-age.png)
*Chance of dying within a year. Source: [US National Center for Health Statistics, 2026](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf). The numbers can be downloaded below.*

The scale on the left is unusual. Each line is ten times the one below it. On a scale like this, anything that multiplies at a steady rate becomes a straight line, and from about 50 onwards human death is very close to one.

It is worth stopping to see why. Suppose that something doubles at each step: 1, 2, 4, 8, 16. On ordinary paper, the steps get taller and taller, and the early ones are too small to see. But if the paper is marked so that each *doubling* takes up the same height, every step is equal, and the points fall on a line. This kind of scale is called logarithmic. It is used for earthquakes, for sound and for epidemics, and it does one thing very well. It turns the question "Is this growing at a steady rate?" into the question "Is this line straight?" The second can be answered by eye.

Gompertz's rule can be written in a few symbols:

$$\mu(x) = \alpha e^{\beta x}$$

Here $$x$$ is age and $$\mu$$ is the risk at that age. The first number, $$\alpha$$, sets how high the line starts. The second, $$\beta$$, sets how steep it is, and it is the one that matters. The time the risk takes to double is $$\ln 2 / \beta$$. For humans it is usually given as about eight years.[^4]

Real life is rougher than the formula. In the American table, doubling took about 12 years between the ages of 40 and 50, and about seven and a half between 60 and 90. That is a simple calculation from the table, and a different country or year would give slightly different numbers.

In 1860 another actuary, William Makeham, improved the fit by adding a constant. Some deaths, he said, have little to do with age: accidents, violence, infections that take the strong as easily as the weak. In young adults these are a large part of a small total. That is why the line is flat and bumpy at twenty and smooth at seventy. Beneath the noise of chance, the other thing is always rising.

## The dangerous first year

The rule begins in early adulthood. What happens before that?

The first year of life is more dangerous than any other until the middle fifties. In the American table, 553 of every 100,000 babies die before their first birthday. Then the risk falls very fast. By the age of ten it reaches its lowest point, about 10 in 100,000. There is no safer age to be. An American of ten is about fifty times less likely to die in the coming year than a newborn.

After that the line turns. It jumps in the late teens, when people begin to drive, drink and fight, and from then on it climbs for the rest of life.

So the full picture looks like the side of a bathtub: high at the start, low in the middle, high at the end. Engineers know the same shape from machines. New machines fail because of faults in the factory. Old ones fail because they are worn. In between there is a long quiet time, when failure is mostly bad luck.

For most of history the left side of the bathtub was terribly high. In many places a quarter of all babies, or more, did not live to be one year old. When life expectancy rose from about 40 to about 80, much of the gain came from there. It did not mean that people used to grow old at forty. Anyone who reached sixty in 1800 could hope to see seventy. It meant that the cemetery was full of small graves.

## When people die

A risk is one thing, and the number of deaths is another. Risk is highest at the oldest ages, but not many people are left there to run it. So where do most deaths fall?

![Bars for each ten years of age. Of 100,000 babies, 718 die before ten, and the bars then grow slowly to 10,513 in the sixties, 19,085 in the seventies and 33,186 in the eighties, which is the tallest. Then come 23,695 in the nineties and 2,116 at 100 or over](/images/when-people-die.png)
*Calculated from the [US life table for 2024](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf).*

If today's risks never changed, one third of all Americans would die in their eighties. The single most common age would be 88. Yet life expectancy at birth is 79.

How can both be right? Life expectancy is an average, and averages are pulled down by early deaths. It takes about twelve people who die at 84 to balance one who dies at 20. So the most usual age of death is nine years later than the figure you see in the news. About one American in four, at these rates, would live to be 90. Two in a hundred would reach 100.

The shape has another meaning. It was not always so narrow. As fewer people die young, deaths are squeezed together at the end. We have not so much stretched life as straightened its path. Most people now walk nearly the whole way, and fall near the same place.

## Your own risk, in small units

A yearly risk of 0.2 percent is hard to feel. There are two small units that help.

The first is the *micromort*, a one-in-a-million chance of death. If you divide the yearly risks in the table by 365, you get what it costs, in micromorts, just to be alive for a day.

| Age | Chance of dying on an average day, in micromorts |
|---|---|
| 20 | 2 |
| 30 | 3.5 |
| 50 | 11 |
| 70 | 50 |
| 90 | 378 |

Those are my own sums from the American table, and they are averages. They mix the healthy with the very sick. Still, they give a sense of scale. A risk that would be frightening to a woman of 30 may be one that a man of 70 meets every morning before breakfast.

The second unit looks at the problem from the other side. David Spiegelhalter, a statistician at Cambridge, noticed that a young adult can expect about 57 more years, and that 57 years is almost exactly one million half hours. He called each half hour a *microlife*.[^5] You use up 48 of them every day by being alive. Some habits cost extra. By his estimate, two cigarettes cost one. So does being five kilograms overweight, for each day that you carry it. Twenty minutes of exercise gives you back two.

This gives a lovely way to think about it. Someone who smokes a pack a day loses about ten microlives, which is five hours. So they are living through 29 hours in every 24. They are not just at risk of something in the far future. They are travelling towards it faster, today.

Spiegelhalter is careful about the limits. These figures are averages over whole lives, and they come from comparing groups of people who may differ in other ways. Nobody's clock really jumps forward by thirty minutes when they finish a hamburger. But a unit does not have to be perfect to be useful. It only has to make the right things look big.

## A virus that knew the rule

In 2020 the curve turned up in an unexpected place.

Spiegelhalter looked at who was dying of COVID-19 in England and Wales in the first wave.[^6] The risk was not spread evenly. It rose by nearly 13 percent for each year of age, which means that it doubled about every six years. That is a little steeper than ordinary death, whose risk in the same population grew by about 10 percent a year and doubled every seven.

The two lines were nearly parallel. So he found a simple way to describe the danger. By the early estimates, catching the virus packed about a year's worth of ordinary risk into a few weeks. It did not pick on the old for a reason of its own. It took the risk they already had, and made them face it all at once.

That is useful, and it can also be misused. Some people heard it and said, "So these people would have died anyway." That is wrong. To live through a year's risk is not to lose a year of life. Most people survive a year's risk, and go on for many more. Those who died had, on average, a good deal of life in front of them, because at every age, people do.

## What a doubling means

The rule leads to a strange conclusion. Suppose a wonderful drug cut everyone's risk of dying in half, at every age, for ever. It sounds as if it should double the length of life.

It would not. Halving the risk takes you back by one doubling, which is about eight years. A person of 70 would have the risk of a person of 62, and then it would start climbing again at the same speed. I tried it with the American table. A 40-year-old can expect about 41 more years. Cut every risk in half, and it becomes about 48. Seven years is a great gift. No single medicine has ever done that for everyone. But it is not forty.

The same arithmetic applies to diseases. In 1977 the demographer Nathan Keyfitz asked what would happen if cancer were eradicated. It is a natural thing to ask, with a surprising answer. In American tables from around 1990, removing every death from cancer would have added a little over three years to life expectancy.[^7] Removing all the major diseases of the heart and blood vessels would have added nearly seven.

Why so little? Because the people who are saved from cancer are not made young. They are mostly in their sixties, seventies and eighties. They still have hearts and kidneys and brains of the same age, and something else is waiting. It is like repairing one hole in an old roof.

This is sometimes used as an argument against cancer research, and it is a bad one. Three years on average hides a great deal. Most people would gain nothing, because it would never have killed them. But cancer causes about one death in five, so those who would have died of it would gain some fifteen years each. Ask any of them if it is worth it.

But it does explain why many scientists who study ageing care less about single diseases and more about the slope of the line. Cure one disease and the line moves down a little. Change the slope and everything changes.

## What is the line made of?

Gompertz wondered about this himself. He suggested two causes of death that exist side by side. One is chance, which can strike at any age. The other is a slow loss of the power to resist.[^1] Two centuries later, biologists are still trying to say exactly what is being lost.

One of the most attractive answers comes from engineers. Leonid Gavrilov and Natalia Gavrilova, who have spent their careers on the mathematics of ageing, asked how a thing can grow old if its parts do not.[^8]

It sounds impossible, so let us build it. Imagine a very simple person with ten organs. Each organ has twelve identical parts, and it works as long as at least one is left. A part can fail at any time by pure chance. The chance is the same in every year. A part that has lasted fifty years is exactly as good as a new one. The person dies when any organ loses its last part.

Nothing in this person gets old. Now watch what happens.

```python
import numpy as np

rng = np.random.default_rng(1)
people, organs, spares = 200_000, 10, 12
yearly_loss = 0.025     # every part has the same small risk, at every age

# the year in which each part fails; parts never get "older"
life_of_part = rng.exponential(1 / yearly_loss, (people, organs, spares))
organ_fails = life_of_part.max(axis=2)   # an organ stops with its last part
death = organ_fails.min(axis=1)          # a person dies with the first organ

for a in range(30, 91, 10):
    alive = death >= a
    print(a, round(100 * (death[alive] < a + 1).mean(), 2), "percent")
```

When I ran it, the chance of dying within a year was 0.13 percent at 30, 0.75 at 40, 2.2 at 50, 4.3 at 60, 7.1 at 70 and 11.7 at 90. The risk climbs and climbs, though no part is any worse than it was on the first day.

What has changed is the reserve. At 20 an organ has lost some of its parts, and nobody notices, because there are plenty left. At 70 the same small loss may be the last one. A young body and an old one meet the same accident, and one of them has nothing in the drawer.

Doctors will recognise this. A young man loses a litre of blood and recovers. An old woman breaks a hip, and the hip heals, and she dies of pneumonia. She did not die of the hip. She died because everything she might have used to get over it had already been spent.

The toy does not follow Gompertz's rule exactly. The climb is too quick at first and too slow later. The Gavrilovs showed that if people begin life with different numbers of working parts, and many of them already broken, the curve comes much closer to the real one. That is an uncomfortable thought. It suggests that some of our old age is decided before we are born.

## Does the line ever stop?

If the risk went on doubling, it would soon come close to certainty. Yet a few people live past 110. So perhaps, at the very top, the rule breaks.

In 2018 Elisabetta Barbi and her colleagues studied 3,836 Italians who had reached 105, with carefully checked records.[^9] After that age the risk appeared to stop rising. It stayed level, at about 47.5 percent a year. Each birthday was close to the toss of a coin, but the coin did not get any worse.

It was a startling idea, and the reply came the same year. Saul Newman showed that the same flat line could appear without any biology.[^10] All it takes is a small number of people whose ages were written down wrongly. Real 105-year-olds are so rare that a few younger people mixed in by mistake can bend the whole curve. Leonid Gavrilov and Natalia Gavrilova reached a similar view from other data. They argued that when the records are cleaned, the risk keeps climbing.[^4]

The argument is not settled, and it is a good one to remember. The question was about the limits of human life. The answer may depend on how well a village clerk kept his books in 1904.

## How a crowd can lie

There is a second reason to be careful about the top of the curve, and it is one of the loveliest traps in statistics. A group's risk can fall while nobody's risk does.

Take 200 people aged 100. Half of them are frail, and each year 50 percent of the frail ones die. The other half are strong, and each year only 10 percent of those die. Nobody changes from one kind to the other. Nobody's risk ever goes up or down.

| Year | Frail people left | Strong people left | Risk in the whole group |
|---|---|---|---|
| 1 | 100 | 100 | 30% |
| 2 | 50 | 90 | 24% |
| 4 | 13 | 73 | 16% |
| 6 | 3 | 59 | 12% |

From outside, it looks as if the survivors are getting younger. Their risk has fallen from 30 percent to 12. But no one has improved. The frail have simply gone, and what we are measuring is a different crowd.

So even if the line does go flat after 105, there are two stories that would explain it. In one, something in the body stops getting worse. In the other, every single person goes on getting worse, and only the average stands still, because the weakest keep leaving. The line on the chart is the same. Only following the same people, one by one, could tell the two apart.

This trap is not only for the very old. It appears whenever you compare those who are left with those who began: patients who stay in a study, companies that are still in business, old buildings that seem better made than new ones.

## Is there a limit?

In 2002 James Oeppen and James Vaupel drew a chart that surprised their own profession.[^11] For each year since 1840 they took whichever country had the longest life expectancy for women, and marked it. The points made a straight line. For 160 years the record had gone up by about two and a half years in every ten. That is three months for every year, or six hours for every day.

They added a cruel detail. Again and again, experts had published a limit that life expectancy could never pass. The record had passed each of them, on average within five years of publication.

It was a good story, and for a while it seemed that the line would go on for ever. Jay Olshansky never believed it. In 1990 he had argued that average life expectancy was unlikely to go beyond about 85, for the reason we have already met. Once most early deaths have been prevented, only ageing is left, and every further gain costs more than the last.

In 2024 he and his colleagues looked again, at the places where people live longest, from 1990 to 2019.[^12] Almost everywhere the rise had slowed down. In the United States it had turned around. Hong Kong and South Korea were the exceptions. Of the girls born in Hong Kong in 2019, nearly 13 percent might reach 100. Of those born in the United States, about 3 percent.

Has he been proved right? Partly. His point was never that no one can live longer. It was that no one will, in large numbers, until we learn to slow ageing itself. On that, the two sides are closer than they sound. Both are saying that the easy years have been collected.

## Other animals, other lines

The rule is not only human. In house mice the risk doubles in about 220 days.[^1] The line is the same shape, only steeper.

But nature has more imagination than we do. In 2013 Owen Jones and a large group of colleagues compared humans with 45 other species, from apes to seaweed.[^13] To be fair to short lives and long ones, they measured each species against its own average. Many looked like us, with a risk that rises with age. Modern Japanese women turned out to have one of the most extreme curves of all: very low for most of life, and then a cliff.

Others were quite different. In some the risk hardly moved. The champion was hydra, a tiny animal of ponds, a few millimetres long, which looks like a piece of string with a frayed end. Its risk of death in the laboratory is so low and so steady that, by the researchers' estimate, a few of them might still be alive after 1,400 years. It keeps replacing its cells, and never seems to get tired of it. And there were species whose risk went *down* as they got older, so that each birthday made the next one more likely.

"We think everything must behave in the same way that we do," Jones said.[^13]

## The animal that forgot to age

Most of those exceptions are far from us. They are plants, or creatures without a brain. The one that troubles people is a mammal.

The naked mole-rat is a pink, wrinkled rodent that lives underground in Africa. Graham Ruby and his colleagues at the company Calico went through the records of 3,299 of them, kept over more than 30 years.[^14] A rodent of this size might be expected to live about six years. Some of these passed 30, and the risk of dying did not rise with age. An old mole-rat was no more likely to die tomorrow than a young one.

There is a catch, and the authors say so. Only 447 of the animals had died, and few had been watched to a very great age. The line may begin to climb later than anyone has looked. And by now you know another reason to be careful. If some of the animals were weaker and died early, the average of those who remain would look better than it is.

Still, it raises a question that Gompertz could not have asked. The doubling feels like a law because every person who ever lived has been subject to it. In nature it may be only a habit.

## Try it yourself

The file below this article has the chance of dying at every age from 20 to 99. In Colab, a few lines will find Gompertz's rule in it. Upload the file first, or read it straight from this blog.

```python
import numpy as np, pandas as pd

url = "https://kylesjlee.github.io/mortals/files/us-risk-of-dying-2024.csv"
table = pd.read_csv(url)
age = table["age"]
risk = -np.log(1 - table["chance_of_dying_within_a_year"])

use = (age >= 40) & (age <= 90)
slope, start = np.polyfit(age[use], np.log(risk[use]), 1)

print("risk grows by", round(100 * (np.exp(slope) - 1), 1), "percent a year")
print("it doubles every", round(np.log(2) / slope, 1), "years")
```

It answers that the risk grows by 8.7 percent a year and doubles every 8.3 years. Then change the ages. Use 60 to 90 and the doubling gets faster. Use 20 to 40 and the rule nearly breaks. That is a lesson too. A law of nature can depend on where you start to measure.

After that, try another country. The Human Mortality Database has tables for about forty, some of them going back to the eighteenth century. You could ask whether the slope has changed since Gompertz was alive. People have argued about that question for a hundred years, and you would be looking at the same numbers as they did.

## Living on the curve

It would be easy to find all this cold. A formula with two letters, and every one of us somewhere on it.

I find that it can be read the other way. At thirty the line is so low that most days ask nothing of you. At seventy, when the risk has doubled nearly four times since then, a person still has an excellent chance of seeing next year: more than 98 in 100. Even at ninety it is about 86. The curve is steep, and for a very long time it is also kind.

And it is the same curve for everybody. It can be moved a little up or down by money, cigarettes, medicine and luck, and those little moves are worth fighting for, because each is made of somebody's years. But the slope is shared. The clerk in Breslau, the actuary in London, the Japanese grandmother and the reader of this page have all been climbing the same hill.

Gompertz himself, I should add, lived to be 86.[^1]

## Words worth keeping

- **Actuary**: a person who calculates risks for insurance and pensions.
- **Annuity**: a yearly payment that lasts for the rest of a person's life.
- **Life table**: a list showing how many people survive to each age.
- **Logarithmic scale**: a scale on which equal steps mean equal *multiplication*.
- **Plateau**: a flat part after a rise.
- **Redundancy**: having more parts than are strictly needed, as a reserve.
- **Frail**: weak, and easily harmed.

## Read the originals

- Thomas Kirkwood, ["Deciphering death"](https://pmc.ncbi.nlm.nih.gov/articles/PMC4360127). A biologist of ageing reads Gompertz's 1825 paper and explains what has lasted.
- David Spiegelhalter on [microlives](https://www.almendron.com/tribuna/wp-content/uploads/2014/02/2012bmj-microlives.pdf). Short, and funnier than most of the *BMJ*.
- Leonid Gavrilov and Natalia Gavrilova, ["Why We Fall Apart"](https://spectrum.ieee.org/why-we-fall-apart). Ageing explained for engineers.
- Read [Barbi](https://escholarship.org/content/qt8kz608cj/qt8kz608cj.pdf) and then [Newman](https://pmc.ncbi.nlm.nih.gov/articles/PMC6301564), in that order.

[^1]: Thomas Kirkwood, "Deciphering death: a commentary on Gompertz (1825)", *Philosophical Transactions of the Royal Society B*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4360127)
[^2]: "Halley's life table", a short history shared by James Hanley at McGill University. [Link](https://jhanley.biostat.mcgill.ca/c609/material/HalleyEoB.pdf)
[^3]: Elizabeth Arias and colleagues, "United States Life Tables, 2024", *National Vital Statistics Reports*, 2026, Table 1. [Link](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf)
[^4]: Leonid Gavrilov and Natalia Gavrilova, "Late-life mortality is underestimated because of data errors", *PLOS Biology*, 2019. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6386419)
[^5]: David Spiegelhalter, "Using speed of ageing and 'microlives' to communicate the effects of lifetime habits and environment", *BMJ*, 2012. [Link](https://www.almendron.com/tribuna/wp-content/uploads/2014/02/2012bmj-microlives.pdf)
[^6]: David Spiegelhalter, "Use of 'normal' risk to improve understanding of dangers of covid-19", *BMJ*, 2020. [Link](https://www.bmj.com/content/370/bmj.m3259.full.pdf)
[^7]: "Taeuber paradox", Wikipedia, with figures from official US tables for 1989 to 1991. It was named and explained in Nathan Keyfitz, "What difference would it make if cancer were eradicated?", *Demography*, 1977. [Link](https://en.wikipedia.org/wiki/Taeuber_Paradox)
[^8]: Leonid Gavrilov and Natalia Gavrilova, "The reliability theory of aging and longevity", *Journal of Theoretical Biology*, 2001. Their shorter account for general readers is in *IEEE Spectrum*. [Link](https://spectrum.ieee.org/why-we-fall-apart)
[^9]: Elisabetta Barbi and colleagues, "The plateau of human mortality: Demography of longevity pioneers", *Science*, 2018. [Link](https://escholarship.org/content/qt8kz608cj/qt8kz608cj.pdf)
[^10]: Saul Newman, "Plane inclinations: A critique of hypothesis and model choice in Barbi et al", *PLOS Biology*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6301564)
[^11]: James Oeppen and James Vaupel, "Broken limits to life expectancy", *Science*, 2002. [Link](https://u.demog.berkeley.edu/~jrw/Biblio/Eprints/%20M-O/oeppen.vaupel.2002.pdf)
[^12]: "Human longevity may have reached its upper limit", *Scientific American*, 2024, on a study by S. Jay Olshansky and colleagues in *Nature Aging*. [Link](https://www.scientificamerican.com/article/human-longevity-may-have-reached-its-upper-limit/)
[^13]: "Why do we age? A 46-species comparison", *National Geographic*, 2013, on a study by Owen Jones and colleagues in *Nature*. [Link](https://www.nationalgeographic.com/science/article/why-do-we-age-a-46-species-comparison)
[^14]: Graham Ruby and colleagues, "Naked mole-rat mortality rates defy Gompertzian laws by not increasing with age", *eLife*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783610)

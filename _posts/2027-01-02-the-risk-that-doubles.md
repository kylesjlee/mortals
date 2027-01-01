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

## A nearly straight line

The chart below shows the chance that an American of a given age would die within a year, based on deaths in 2024. At 40 it was about 0.2 percent. At 60 it was 0.9 percent. At 80 it was 4.6 percent.[^2]

![A line rising almost straight from age 20 to 99 on a scale where each step is ten times the last. It marks 0.2 percent at 40, 0.9 percent at 60 and 4.6 percent at 80](/images/risk-by-age.png)
*Chance of dying within a year. Source: [US National Center for Health Statistics, 2026](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf). The numbers can be downloaded below.*

The scale on the left is unusual. Each line is ten times the one below it. On a scale like this, anything that multiplies at a steady rate becomes a straight line, and from about 50 onwards human death is very close to one.

Gompertz's rule can be written in a few symbols:

$$\mu(x) = \alpha e^{\beta x}$$

Here $$x$$ is age and $$\mu$$ is the risk at that age. The number that matters is $$\beta$$, which sets how fast the risk grows. The time it takes to double is $$\ln 2 / \beta$$. For humans it is usually given as about eight years.[^3]

Real life is rougher than the formula. In the American table, doubling took about 12 years between the ages of 40 and 50, and about seven and a half between 60 and 90. That is a simple calculation from the table, and a different country or year would give slightly different numbers.

## What a doubling means

The rule leads to a strange conclusion. Suppose a wonderful drug cut everyone's risk of dying in half, at every age, for ever. It sounds as if it should double the length of life. It would not. Halving the risk takes you back by one doubling, which is about eight years. A person of 70 would have the risk of a person of 62, and then it would start climbing again at the same speed.

This is why many scientists who study ageing care less about single diseases and more about the slope of the line. Cure one disease and the line moves down a little. Change the slope and everything changes.

Gompertz wondered what the line was made of. He suggested two causes of death that exist side by side. One is chance, which can strike at any age. The other is a slow loss of the power to resist.[^1] Two centuries later, biologists are still trying to say exactly what is being lost.

## Does the line ever stop?

If the risk went on doubling, it would soon come close to certainty. Yet a few people live past 110. So perhaps, at the very top, the rule breaks.

In 2018 Elisabetta Barbi and her colleagues studied 3,836 Italians who had reached 105, with carefully checked records.[^4] After that age the risk appeared to stop rising. It stayed level, at about 47.5 percent a year. Each birthday was close to the toss of a coin, but the coin did not get any worse.

It was a startling idea, and the reply came the same year. Saul Newman showed that the same flat line could appear without any biology.[^5] All it takes is a small number of people whose ages were written down wrongly. Real 105-year-olds are so rare that a few younger people mixed in by mistake can bend the whole curve. Leonid Gavrilov and Natalia Gavrilova reached a similar view from other data. They argued that when the records are cleaned, the risk keeps climbing.[^3]

The argument is not settled, and it is a good one to remember. The question was about the limits of human life. The answer may depend on how well a village clerk kept his books in 1904.

## The animal that forgot to age

The rule is not only human. In house mice the risk doubles in about 220 days.[^1] The line is the same shape, only steeper.

Then there is the naked mole-rat, a pink, wrinkled rodent that lives underground in Africa. Graham Ruby and his colleagues at the company Calico went through the records of 3,299 of them, kept over more than 30 years.[^6] A rodent of this size might be expected to live about six years. Some of these passed 30, and the risk of dying did not rise with age. An old mole-rat was no more likely to die tomorrow than a young one.

There is a catch, and the authors say so. Only 447 of the animals had died, and few had been watched to a very great age. The line may begin to climb later than anyone has looked.

Still, it raises a question that Gompertz could not have asked. The doubling feels like a law because every person who ever lived has been subject to it. In nature it may be only a habit.

## Read the originals

- Thomas Kirkwood, ["Deciphering death"](https://pmc.ncbi.nlm.nih.gov/articles/PMC4360127). A biologist of ageing reads Gompertz's 1825 paper and explains what has lasted.
- Read [Barbi](https://escholarship.org/content/qt8kz608cj/qt8kz608cj.pdf) and then [Newman](https://pmc.ncbi.nlm.nih.gov/articles/PMC6301564), in that order.

[^1]: Thomas Kirkwood, "Deciphering death: a commentary on Gompertz (1825)", *Philosophical Transactions of the Royal Society B*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4360127)
[^2]: Elizabeth Arias and colleagues, "United States Life Tables, 2024", *National Vital Statistics Reports*, 2026, Table 1. [Link](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf)
[^3]: Leonid Gavrilov and Natalia Gavrilova, "Late-life mortality is underestimated because of data errors", *PLOS Biology*, 2019. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6386419)
[^4]: Elisabetta Barbi and colleagues, "The plateau of human mortality: Demography of longevity pioneers", *Science*, 2018. [Link](https://escholarship.org/content/qt8kz608cj/qt8kz608cj.pdf)
[^5]: Saul Newman, "Plane inclinations: A critique of hypothesis and model choice in Barbi et al", *PLOS Biology*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6301564)
[^6]: Graham Ruby and colleagues, "Naked mole-rat mortality rates defy Gompertzian laws by not increasing with age", *eLife*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5783610)

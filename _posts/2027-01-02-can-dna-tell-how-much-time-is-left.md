---
title: "Can DNA Tell How Much Time Is Left?"
subtitle: "Epigenetic clocks read age from a blood sample. What they predict depends on what they were taught."
summary: |-
  **A clock in the blood.** Chemical tags on DNA change so steadily with age that a computer can guess a person's age from a few hundred of them.
  Newer clocks were trained on death instead of birthdays, and they track the risk of dying more closely.
  ==The same sample, measured twice, can still come out years apart.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Bioinformatics, Ageing, Statistics]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

Two people can be born on the same day and still not be the same age. One climbs the stairs at seventy without thinking about it. The other needs a chair halfway up at sixty. Doctors have always known this by looking. Over the past decade or so, computers have learned to see some of it in DNA.

The sequence of your DNA hardly changes during your life. What changes is the chemistry on top of it. Small tags, called methyl groups, attach to certain places where the letter C is followed by the letter G. These places are known as CpG sites, and the tags help to turn genes up or down. With age, some sites gain tags and others lose them. They do it in a surprisingly regular way.

## The first clock guessed birthdays

In 2013 Steve Horvath gathered about 8,000 samples that other scientists had already published, from 51 kinds of healthy tissue and cell. He gave a computer more than 21,000 CpG sites and asked it to predict the age of each donor. The method he used throws away whatever does not help. It kept 353 sites. On samples it had never seen, its error was typically 3.6 years.[^1]

The strangest result came from cells that have no birthday at all. Embryonic stem cells came out with an age close to zero. So did adult cells that had been turned back into stem cells in the lab.

One of the original findings did not survive. The paper reported that tumours looked decades older than the people they grew in. Horvath later found a mistake in his own code that had added about 42 years to those samples. In the corrected version, only 6 of 20 cancer types looked older than they should.[^2] The rest of the clock stood. It is a useful reminder that a result in bioinformatics is made of data and code, and either one can be wrong.

## The useful part is the error

A perfect clock would be useless, because it would only tell you what your passport already says. The interesting people are the ones it gets wrong.

Riccardo Marioni and his colleagues followed 4,658 people in four long-running studies, 862 of whom died. People whose blood looked five years older than their real age had a 21 percent higher risk of dying during the study. After the team also accounted for other known risks, the figure was 16 percent.[^3] The clock had been built to guess birthdays, and without being asked, it had picked up something about death.

## The second generation was taught about death

If death is what you want to know about, a birthday is the wrong thing to teach. Two later clocks changed the lesson.

Morgan Levine's team first combined nine ordinary clinical measurements with age into a single score that reflects health. Then they looked for CpG sites that could predict that score, and ended up with 513.[^4] Ake Lu, Horvath and others went further. Their clock, GrimAge, uses DNA tags to estimate the levels of seven proteins in the blood and the amount a person has smoked. It combines those estimates to predict the time until death.[^5]

| Clock | What it was taught to predict | One extra year means |
|---|---|---|
| Horvath, 2013 | Age | Not its purpose |
| PhenoAge, 2018 | A health score from clinical tests | 4.5% higher risk of death |
| GrimAge, 2019 | Time until death | 10% higher risk of death |

The last two numbers come from different groups of people, so they are not a fair race. But the direction makes sense. A model learns what it is shown.

It is also worth noticing what GrimAge is reading. Part of its power comes from a record of smoking that stays written on the DNA. What looks like a measurement of ageing may partly be a memory of harm.

## The same blood, nine years apart

Albert Higgins-Chen and his colleagues asked a plain question. What happens if you measure the same sample twice? For six well-known clocks, the two answers differed by as much as nine years.[^6]

The reason is arithmetic. Every CpG site is measured with a little noise, and a clock that leans on a few hundred single sites collects all of it. The team's repair was arithmetic too. They retrained the clocks on broad patterns shared by many sites, so that the noise in any one of them mattered less. Most repeated measurements then agreed to within about a year and a half.

So if you read that a diet or a pill made someone three years younger, the first question is not how it works. It is how many times they measured.

## What the clock does not know

These numbers describe groups. A 10 percent higher risk is still small when the risk itself is small, which it is for most people in middle age. No clock can look at one person and name a year.

Nor does it know why. Levine's team wrote that they could not say whether the tags cause ageing or only follow it, or whether turning the clock back would change anything else. A clock on the wall works the same way. You can move its hands, and the evening still comes.

## Read the originals

- [Horvath's 2013 paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC4015143/), then [his correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC4427927). Reading the two together is a lesson in how science repairs itself.
- [Higgins-Chen and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC9586209) on noise. Good for anyone who wants to build a model from biological data.

[^1]: Steve Horvath, "DNA methylation age of human tissues and cell types", *Genome Biology*, 2013. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4015143/)
[^2]: Steve Horvath, "Erratum to: DNA methylation age of human tissues and cell types", *Genome Biology*, 2015. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4427927)
[^3]: Riccardo Marioni and colleagues, "DNA methylation age of blood predicts all-cause mortality in later life", *Genome Biology*, 2015. The figures are for a second clock, made by Gregory Hannum's team. Horvath's clock gave 11 and 9 percent. [Link](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4350614/)
[^4]: Morgan Levine and colleagues, "An epigenetic biomarker of aging for lifespan and healthspan", *Aging*, 2018. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/)
[^5]: Ake Lu and colleagues, "DNA methylation GrimAge strongly predicts lifespan and healthspan", *Aging*, 2019. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6366976/)
[^6]: Albert Higgins-Chen and colleagues, "A computational solution for bolstering reliability of epigenetic clocks", *Nature Aging*, 2022. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC9586209)

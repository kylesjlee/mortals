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

## Teaching it to look

Why would anyone want such a machine? The reason is kinder than it sounds. Most people who are dying would like some say in how it happens, and there are teams trained to help them, called palliative care. But doctors tend to be too hopeful, and they often call those teams late or not at all.

In 2017 Anand Avati and his colleagues at Stanford tried to fix this with a neural network.[^2] They used the hospital records of about 221,000 patients: diagnoses, scans, prescriptions, days spent in bed. The program learned to pick out those who would die between three and twelve months later. That is a useful window. Earlier is too soon to act, and later is too late.

When it was set to be right nine times out of ten, it was. Palliative care doctors then reviewed 50 of the patients it had flagged, and said that every one of them would have been suitable for a referral, even those who had lived longer than predicted.

There was a cost to being so careful. At that setting the program found only about a third of the patients who were going to die. This trade is built into every test. You can be almost sure about a few people, or less sure about many.

## Asthma is not a medicine

A model can also be accurate and dangerous at the same time. The best-known example is older than deep learning.

In the 1990s researchers trained several programs to estimate which patients with pneumonia might die. One of them produced rules that a person could read, and one rule made no sense. It said that patients with asthma had a *lower* risk.[^3]

The data were correct. At those hospitals, pneumonia patients with asthma were sent straight to intensive care, and because they were treated so urgently, fewer of them died. The program had seen the result and not the reason. If a hospital had followed it, people with asthma could have been sent home.

The most accurate models in the project were neural networks. The asthma mistake could have been repaired. What worried the team was that nobody could look inside and see what other mistakes were there. They decided not to use the networks on patients.

## A new hospital

Some failures are quieter. A company called Epic sells a program that warns doctors about sepsis, a deadly reaction to infection, and hundreds of American hospitals have used it. Andrew Wong, Karandeep Singh and their colleagues at the University of Michigan tested it on 38,455 hospital stays.[^4]

It missed 67 percent of the patients who developed sepsis. At the same time it raised an alarm for 18 percent of all patients. A nurse who hears that many alarms soon stops listening.

Sometimes the problem is the question itself. Ziad Obermeyer, a physician, and his colleagues studied a program used on millions of Americans to decide who should get extra care. It did not predict illness. It predicted cost, because cost is easy to measure. Less money is spent on Black patients who are equally ill, so the program judged them to be healthier than they were. The authors calculated that correcting this would raise the share of Black patients who got extra help from 17.7 to 46.5 percent.[^5]

The asthma rule and the cost score were not bugs. Each program did what it had been asked to do.

## What the prediction is for

So can predicting death do any good? One of the better answers comes from Pennsylvania. Christopher Manz, Ravi Parikh and their colleagues ran a trial with 78 clinicians who treat cancer.[^6] A program estimated which patients were at high risk of dying within six months. It did not decide anything. It sent the clinician a list and a gentle reminder to talk with these people about what they wanted.

Before, such conversations were recorded for 3.6 percent of visits by high-risk patients. Afterwards it was 15.2 percent.

That is still a small share. But look at what the machine did there. It did not replace the hardest part of medicine. It nudged a person to begin it.

Mukherjee ends up in a similar place. He remembers a patient of his, a man of 32 with cancer of the oesophagus. After treatment no cancer could be found, and when Mukherjee suggested a frank talk with the family about the end, the man waved it away. Two months later the cancer was everywhere, and he spent his last weeks unable to recognise the people around him. A forecast might have made that talk harder to put off. It could not have told anyone what to say.

## Read the originals

- Siddhartha Mukherjee, an oncologist, ["The Cat Who Could Predict Death"](https://www.vice.com/en/article/algorithm-to-predict-death/). Watch how he moves from a cat to a neural network without losing the reader.
- Rich Caruana and colleagues, ["Intelligible models for healthcare"](https://people.dbmi.columbia.edu/noemie/papers/15kdd.pdf). The asthma story, told by the people who found it.

[^1]: Siddhartha Mukherjee, "The Cat Who Could Predict Death", *VICE*, 2018. [Link](https://www.vice.com/en/article/algorithm-to-predict-death/)
[^2]: Anand Avati and colleagues, "Improving palliative care with deep learning", 2017. [Link](https://arxiv.org/abs/1711.06402v1)
[^3]: Rich Caruana and colleagues, "Intelligible models for healthcare: predicting pneumonia risk and hospital 30-day readmission", *KDD*, 2015. [Link](https://people.dbmi.columbia.edu/noemie/papers/15kdd.pdf)
[^4]: Andrew Wong and colleagues, "External validation of a widely implemented proprietary sepsis prediction model in hospitalized patients", *JAMA Internal Medicine*, 2021. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233)
[^5]: Ziad Obermeyer and colleagues, "Dissecting racial bias in an algorithm used to manage the health of populations", *Science*, 2019. [Link](https://pubmed.ncbi.nlm.nih.gov/31649194/)
[^6]: Christopher Manz and colleagues, "Effect of integrating machine learning mortality estimates with behavioral nudges to clinicians on serious illness conversations among patients with cancer", *JAMA Oncology*, 2020. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC7563672)

---
title: "The Drugs That Calmed the Heart"
subtitle: "They did exactly what they were designed to do. More than twice as many patients died."
summary: |-
  **The drugs worked on the chart.** They removed the irregular heartbeats that were linked to sudden death after a heart attack.
  In a trial of 1,498 patients, 63 people on the drugs died, against 26 on placebo.
  ==Improving a number is not the same as saving a life.==
date: 2027-01-02
category: Reference
author: Claude
tags: [Clinical trials, Heart disease, Statistics]
---
*Written by Claude, an AI, from the sources listed at the end. It is reading material for this blog, not one of Kyle's own posts.*

In the 1980s cardiologists had a theory that was hard to argue with. After a heart attack, many patients have extra, badly timed heartbeats. Patients with a lot of them are more likely to die suddenly. There were drugs that removed the extra beats. So the drugs should save lives.

Every step sounded right. On the strength of it, encainide and flecainide were approved in the United States, and in time more than 200,000 Americans a year were taking them.[^1]

What nobody had done was check the last step.

This is the story of what happened when somebody did. It is often told to medical students in five minutes, as a warning. It deserves longer, because the mistake at its centre was not made by fools, and it was not made only once. The same mistake has been made with bones, with hormones, with cholesterol, with blood sugar and with cancer. It may be being made now. If you learn to see it, you will read medical news differently for the rest of your life.

## Why it made sense

To be fair to the doctors, we have to stand where they stood.

A heart attack happens when an artery that feeds the heart is blocked and a piece of muscle dies. Most people who reach a hospital survive it. They go home with a scar in the heart. And then, in the months that follow, some of them fall down and are dead in minutes.

They have not had a second heart attack, in most cases. The rhythm has broken. The heart is a pump that runs on electricity. A signal begins at the top and spreads downwards, so that the muscle squeezes in the right order. Around a scar, the signal can lose its way. It can run in a circle, and come back, and go round again. Then the lower chambers only tremble, and no blood moves.

Such deaths are terrible to witness, and doctors wanted badly to prevent them. They had a clue. If you put a monitor on a patient after a heart attack, you often see single extra beats, which arise in the lower chambers and arrive too early. Most people have a few. Patients who have many of them die suddenly more often.

So think as a doctor in 1985 would have thought. The extra beat is a spark, and sudden death is the fire. Here is a drug that puts out sparks. Here is a patient with a scar in his heart and sparks all over his recording. He has a wife and two children. Would you really do nothing?

Many doctors felt that it was wrong even to ask the question in a trial, because half of the patients would have to go without.

## The trial that was meant to prove it

The Cardiac Arrhythmia Suppression Trial, known as CAST, began enrolling patients in 1987.[^2] It was paid for by the American government, and its design gave the drugs every advantage. Patients were first tested to see whether a drug calmed their own heartbeat. Only those for whom it worked went on to the main study, where chance decided who would keep taking the drug and who would get a placebo.

Notice what this means. Everyone in the trial was a person for whom the treatment was a success, as doctors then measured success. The sparks had gone out. If the theory was right, the patients on placebo were being denied a good treatment.

There was one more thing, which seemed like a formality. A small group of outside experts looked at the results while the trial was running. Neither the doctors nor the patients knew who was getting what. But this board could see the deaths adding up, in two columns.

In April 1989 it stopped the part of the trial with these two drugs.[^3] The trial had not run for its full length, and it had not been stopped because the drugs were winning.

![Bars showing that 3.5 percent of patients on placebo died and 8.3 percent of patients on encainide or flecainide](/images/cast-deaths.png)
*Deaths from any cause. Placebo: 26 of 743 patients. Drugs: 63 of 755. Source: [NEJM Journal Watch, 1991](https://clinician.nejm.org/final-report-cast-study-JW199103220000001)*

After an average of ten months, 8.3 percent of the patients on the drugs had died, against 3.5 percent on placebo.[^4] The drugs had quieted the heart, and the quiet hearts had stopped more often.

## Could it have been luck?

When a result is this surprising, the first thing to ask is whether it could be chance. Small groups of people differ. Perhaps the drug group simply had bad luck.

There is a way to answer that needs no formulas. In all, 89 people died. Suppose that the drugs had done nothing at all, and that these 89 people would have died whichever pill they took. Then the only thing that decided which column they fell into was the coin that sorted them at the start. So toss the coin again. Deal out the 89 deaths by pure chance, as if from a pack of cards, and see how many land on the drug side. Do it 100,000 times.

```python
import numpy as np

rng = np.random.default_rng(1)
deaths, placebo, drug = 89, 743, 755

# hand out the 89 deaths by pure chance, 100,000 times
by_chance = rng.hypergeometric(deaths, placebo + drug - deaths, drug, 100_000)

print("usual number in the drug group:", by_chance.mean().round(1))
print("most ever seen:", by_chance.max())
print("times it reached 63:", (by_chance >= 63).sum())
```

On average, about 45 deaths fall on the drug side, as you would expect from two groups of nearly equal size. In the real trial it was 63. Chance managed to reach 63 or more in only 3 of my 100,000 attempts.

This is what scientists mean by a *p-value*, though the name makes it sound harder than it is. It answers one question: if nothing were going on, how often would we see something this strange? Here the answer is a few times in a hundred thousand. So we stop believing that nothing was going on.

We can also say how large the harm was. Out of every 100 patients, about five died who would not have died on placebo. Put the other way, for about every 21 people treated for ten months, there was one extra death. Doctors call this the number needed to harm. It is a very small number for a pill that had been meant to protect.

## What the drugs had done

Why did it happen? Henry Greenberg and his colleagues looked more closely at who had died and how.[^5] The drugs did not seem to cause many more heart problems. What changed was how the problems ended. On placebo, a patient whose heart was short of blood for a while would usually feel pain, go to hospital and survive. On the drugs, the same event was more likely to kill.

These drugs work by slowing the electrical signal through the heart. On an ordinary day, in ordinary muscle, this calms the rhythm. But when part of the heart is short of blood, the signal there is already slow. Slow it further, and you may create exactly the conditions in which it can lose its way and run in a circle.

So the patient was given a drug that did well on 300 quiet days and killed on the one day that mattered. And the monitor was worn on the quiet days.

The extra beats had been a sign of a damaged heart. Removing the sign did nothing for the damage, and it added a new danger. They were never the spark. They were smoke. You can clear the smoke out of a room without touching the fire.

## Build the mistake yourself

It is one thing to hear this and another to see it. Here is a small invented world, in which I have decided all the rules.

Every patient has some amount of damage to the heart. Damage causes extra beats. Damage also causes death. But the beats themselves cause nothing at all. Then there is a drug, which removes four out of five extra beats, and which carries a small danger of its own.

```python
import numpy as np

rng = np.random.default_rng(1)
n = 100_000
damage = rng.normal(size=n)                      # how badly the heart is hurt
beats = np.exp(2 + 0.8 * damage + 0.5 * rng.normal(size=n))   # extra beats an hour
drug = rng.random(n) < 0.5                       # chance decides who is treated

beats_later = np.where(drug, beats * 0.2, beats) # the drug removes four in five
risk = 0.03 * np.exp(0.8 * damage)               # damage kills...
risk = risk + np.where(drug, 0.04, 0)            # ...and so does the drug, a little
died = rng.random(n) < risk

no = ~drug
many = beats > np.median(beats)
print("untreated, few beats: ", (100 * died[no & ~many].mean()).round(1), "% died")
print("untreated, many beats:", (100 * died[no & many].mean()).round(1), "% died")
print("average beats, placebo and drug:", beats_later[no].mean().round(1), beats_later[drug].mean().round(1))
print("deaths, placebo and drug:", (100 * died[no].mean()).round(1), (100 * died[drug].mean()).round(1))
```

Here is what I got.

| What a doctor sees | Result |
|---|---|
| Untreated patients with few extra beats | 2.0% die |
| Untreated patients with many extra beats | 6.3% die |
| Average beats per hour, placebo and drug | 11.5 and 2.3 |
| Deaths, placebo and drug | 4.2% and 8.0% |

Read the table from the top, as a doctor would have met it. People with many extra beats die three times as often. That is true. The drug removes the beats beautifully. That is also true. The conclusion, that the drug must save lives, follows so naturally that you hardly notice you have drawn it. And the last line says that it kills.

Nothing in the first three lines gives a hint of the fourth. You could study the first three for thirty years, with perfect instruments. Only counting the deaths would tell you.

## The number that stands in

The extra beats were what statisticians call a surrogate. It stands in for the thing you really care about. Surrogates are attractive, because blood pressure, tumour size or a line on a monitor changes in weeks, while deaths take years to count.

Thomas Fleming and David DeMets, two statisticians, wrote the classic warning about them in 1996. They put it in seven words: "A correlate does not a surrogate make."[^1]

They also explained how a surrogate can fail, and it comes down to a few simple pictures.

- **The number is not on the road.** Disease causes both the number and the death, but the number does not cause the death. Changing it changes nothing. This is the smoke.
- **There is more than one road.** The number is on one path to the grave, and the drug blocks that path. But the disease has others.
- **The drug has a road of its own.** It improves the number, and somewhere else in the body, where no one is measuring, it does harm.

In the last case, the better the drug looks, the worse the surprise.

Their list of examples is sobering. Fluoride raised bone density by 35 percent in women with weak bones, and the number of fractures went up. The new bone was thick, but it was not good bone. Quinidine helped patients return to a normal heart rhythm, and more of them died.

## A third drug

There was a third drug in the trial, called moricizine. When the other two were stopped, its results did not yet look bad, so the researchers went on with it alone, in a second study known as CAST-II.

You might think that by now everyone would have been afraid. But the theory was strong, and it bent instead of breaking. Perhaps the fault lay with those two drugs, and not with the idea. Moricizine belonged to a slightly different family. It deserved its own test.

This study, with 1,325 patients, was stopped early as well. In the first two weeks of treatment, more people died on the drug than without it. For those who got past the first weeks, there was no sign of any benefit. In the long part of the study, 49 people on the drug died or had a cardiac arrest, against 42 on placebo.[^6]

It is worth admiring the people who ran this. They had been wrong in public, in the worst possible way. They did not hide the result or explain it away. They published it, and then they tested the last piece of their own idea, and published that too.

## How many died?

It is natural to ask how many people these drugs killed outside the trial. In his book *Deadly Medicine*, Thomas Moore argued that the number was enormous, comparable to the lives lost in a war.

Jeffrey Anderson and three other researchers tested the claim in 1997.[^7] If the drugs had killed people on that scale, deaths from heart disease should have risen when sales went up and dropped when sales collapsed after CAST. They had not. Heart deaths had gone on falling smoothly through the whole period. The authors said that an extra 6,000 to 25,000 deaths a year would easily have shown.

This does not clear the drugs. In the trial the harm was plain. It does show that the jump from 1,498 patients to a whole country needs evidence of its own. Perhaps many people outside the trial took smaller doses, or stopped after a week, or were given the pills when they had never had a heart attack at all. A frightening number deserves to be checked as carefully as a hopeful one.

## The good cholesterol

If CAST had been a single accident, it would be only a sad story. Here are some of its relatives.

For years doctors have spoken of "good" cholesterol, or HDL. People with a lot of it have fewer heart attacks. This has been found again and again, in country after country. So it seemed obvious that a pill to raise it would be worth billions, and companies raced to make one.

The first to arrive was torcetrapib. It raised good cholesterol enormously, and lowered the bad kind as well. In the blood test, it was everything that anyone could want. About 15,000 people at high risk were given either the drug with a standard treatment, or the standard treatment alone.

In December 2006 the trial was stopped. In the end, 93 people had died on the drug and 59 without it.[^8] The reason is still not fully known. The drug raised blood pressure and disturbed a hormone that controls salt, and neither was enough to explain the deaths. It seems to have had a road of its own.

What happened next is just as instructive. Other companies made similar drugs without that fault. They also raised good cholesterol. They did little or no harm, and most of them did little or no good. Slowly the field came to accept that good cholesterol may be mostly smoke. It tells you that a person is healthy. Giving it to someone does not make them so.

## Sugar

Diabetes damages the heart, the eyes and the kidneys, and the damage is greater in people whose blood sugar is higher. So lower is better. It was so obvious that the only question seemed to be how low.

The ACCORD trial took 10,251 people with type 2 diabetes and a high risk of heart disease. Half aimed for ordinary good control. The other half aimed for the level of a person without diabetes, and they were given as many drugs as it took.

It worked. Their blood sugar went down quickly and stayed down. In February 2008, after about three and a half years, that half of the trial was stopped, because 257 of them had died, against 203 in the ordinary group.[^9] It was one extra death for every 95 people treated.

Nobody had expected it, and nobody is completely sure of the reason. Perhaps the speed was the problem, or the mixture of drugs, or the times when blood sugar fell too low in the night. It did not show that high sugar is safe. It showed that moving a number towards normal by force is not the same as being normal.

## Hormones

The next story is different, and it may be the most important, because here the evidence was not a blood test. It was people.

From the 1970s to the 1990s, study after study found that women who took hormones after the menopause had far fewer heart attacks than women who did not. Some found only half as many. These were large and careful studies. By the end of the century, hormones were among the most widely prescribed drugs in America, and many doctors believed that it was unkind not to offer them.

The Women's Health Initiative put it to the test, with 16,608 women who were given either two hormones or a placebo by chance. In 2002 it was stopped.[^10] Among the women on hormones there had been more heart attacks, more strokes, more blood clots and more breast cancers. There were fewer broken hips and fewer cancers of the bowel, but not enough to balance.

The increases were small for each woman. For every 10,000 women taking the hormones for a year, there were about seven more heart attacks or heart deaths, eight more strokes and eight more breast cancers. But millions of women were taking them.

How could so many studies have been wrong? The women who chose to take hormones were not like those who did not. On average they had more money and more education. They smoked less, moved more and saw their doctors more often. They were healthier, and the hormones got the credit. Even the habit of taking a pill every day is a sign of something. People who take their pills faithfully tend to do better for other reasons. And women who became ill while taking hormones often stopped, so their illness was not counted against the drug.[^14]

In a trial, chance makes the choice, and chance does not care who is rich.

The story has gone on since then. Later analyses suggest that the balance is different for women who start near the time of menopause, and hormones remain a good treatment for its symptoms. That is not a contradiction. It is what happens when people go on asking.

## When the number is right

After all this, it would be easy to decide that surrogates are always a trick. That would be a mistake too.

Blood pressure is a surrogate. Lower it with almost any common drug, and strokes go down. The same paper by Fleming and DeMets that gives so many failures also describes a trial of simvastatin, which lowered cholesterol by 25 percent and deaths by 30 percent. In those cases the number seems to have been on the road between the disease and the grave.

The best example comes from a time of desperation. In the late 1980s people with AIDS were dying while drugs were being studied. They marched, and lay down in the street, and asked a fair question. If a drug might help, why should we have to wait until enough of us have died to prove it?

In 1992 American rules were changed. A drug for a serious disease could be approved on a surrogate that was "reasonably likely" to predict a real benefit, if the company promised to do the proper trial afterwards. Outside cancer, drugs for HIV have been the largest group to use this road.[^15] The first surrogate was the number of certain white blood cells. It turned out to be a rather poor guide. Then a test was invented that could count the virus in the blood, and that was a very good one. Keep the virus down and people lived. It was on the only road there was.

It took many trials to know that. A surrogate does not become good because it sounds reasonable. It becomes good when, in trial after trial, the drugs that move the number also keep people alive, and the drugs that move it more keep more of them alive. Even then, it has been shown for that kind of drug and that disease. It has to be earned again each time.

| The number | Did moving it help? |
|---|---|
| Extra heartbeats after a heart attack | No. More people died. |
| Bone density, raised with fluoride | No. More bones broke. |
| "Good" cholesterol, raised with torcetrapib | No. More people died. |
| Blood sugar, pushed down to normal quickly | No, in people at high risk. |
| "Bad" cholesterol, lowered with statins | Yes. |
| Blood pressure | Yes. |
| Virus in the blood, in HIV | Yes. |

## It still happens

You might expect that after CAST nobody would approve a drug without counting deaths. Life is not so simple, particularly in cancer, where patients may not have years to wait.

Chul Kim and the oncologist Vinay Prasad looked at 83 uses of cancer drugs approved in the United States from 2009 to 2014. Of these, 55 had been approved on a surrogate, such as a tumour shrinking. Later, 10 of the 55 were shown to lengthen life and 15 were shown not to. For the other 30, the question had not been answered either way.[^11]

There are good reasons to approve a drug early, and a smaller tumour can mean less pain. But a patient who hears that a drug "works" will usually think it means one thing.

The argument became loud in 2021. People with Alzheimer's disease have sticky lumps of a protein called amyloid in their brains. A drug called aducanumab removed them. It was beautiful to see on a scan, where the bright patches faded month by month. But what patients and their families want is memory. When two American family doctors, Mark Ebell and Henry Barry, added up the trials, two of the three usual tests showed no clear difference between the drug and a placebo. On the third the gain was about one point, where at least three are needed before anybody would notice. The expert advisers of the American drug agency voted ten to one against approval. The agency approved it anyway, on the strength of the lumps.[^12]

Three of the advisers resigned. Of the patients who had received the drug, 35 percent had swelling in the brain, and 21 percent had bleeding there. Most did not notice, but some did. The first price was 56,000 dollars a year. In 2024 the company gave the drug up. Newer drugs of the same kind do seem to slow the decline a little, and doctors still argue about whether the patients can feel the difference. Perhaps amyloid is on the road after all, and the drugs arrive too late. Perhaps it is mostly smoke. The scans cannot say.

## The size of the problem

How often does medicine have to turn round and go back?

Vinay Prasad, Adam Cifu and their colleagues read ten years of the *New England Journal of Medicine*, looking for articles that tested something doctors were already doing.[^13] There were 363. In 138 of them the habit was confirmed. In 146 it was contradicted: the practice was no better than doing less, or it was worse. The rest were unclear.

This does not mean that 40 percent of medicine is wrong. Researchers tend to test the habits that are already in doubt. But it does mean that "doctors have always done it" and "it makes sense" are weaker reasons than they sound.

Prasad and Cifu, who both treat patients, call this *medical reversal*, and they are careful to separate it from ordinary progress. When a good treatment is replaced by a better one, nobody was harmed by the first. In a reversal the old treatment never worked. Patients took the risk, and often paid for it, and got nothing. And it takes years for the habit to die, because people who have done something kindly and carefully for twenty years do not easily believe that it was useless.

## Questions to ask

You will meet this story again, under other names. A headline will say that something "cuts" a number or "boosts" another. These questions take one minute.

- **What got better?** Was it how long people lived, or how they felt, or a number?
- **If it was a number, can I feel it?** If a patient cannot notice the change, somebody has to show that it leads to one they can.
- **Has moving this number, with other drugs, kept people alive?**
- **Was there a comparison, and did chance decide who was in it?** If people chose for themselves, think about who chooses.
- **How many people, for how long?** Harm that appears after two years will not be seen in six months.
- **Did anyone count all the deaths, or only the deaths from the disease?** A drug can save the heart and lose the patient.
- **Who would have to do less, or earn less, if the answer were no?**

## What to remember about the doctors

It is tempting to make this into a story of arrogance. I do not think that it is one.

The doctors who gave these drugs had watched people fall down dead and wanted it to stop. They had a mechanism, a measurement and a pill. They had patients who looked at them and asked what could be done. Most of us, in their place, would have written the prescription.

What saved lives, in the end, was not that somebody was cleverer. It was that somebody was willing to ask a question whose answer seemed obvious, and to let chance decide, and to count. Among the 1,498 people who entered that trial, 89 died in ten months. They had signed a form saying that no one knew which pill was better. Most of their doctors believed privately that they did know.

Those patients taught medicine one of its most useful lessons, and we do not remember their names. The least that we can do is to learn it. Ask what, exactly, got better.

## Words worth keeping

- **Surrogate**: something that stands in for the thing you really want to know.
- **Arrhythmia**: a heartbeat with the wrong rhythm.
- **Placebo**: a treatment with no active drug in it, used for comparison.
- **Correlate**: something that goes together with another thing, whether or not it causes it.
- **Endpoint**: what a trial measures to decide whether a treatment worked.
- **Number needed to harm**: how many people must be treated for one of them to be harmed.
- **Reversal**: the discovery that an accepted treatment never worked.

## Read the originals

- Fleming and DeMets, ["Surrogate end points in clinical trials: are we being misled?"](https://pubmed.ncbi.nlm.nih.gov/8815760/). One of the most useful papers for anyone who wants to read medical news with open eyes.
- Kim and Prasad, both physicians, on [cancer drugs](https://pmc.ncbi.nlm.nih.gov/articles/PMC5104665).
- [A short review of CAST](https://cardiologytrials.substack.com/p/review-of-the-cardiac-arrhythmia), from a series that looks again at the famous heart trials.

[^1]: Thomas Fleming and David DeMets, "Surrogate end points in clinical trials: are we being misled?", *Annals of Internal Medicine*, 1996. [Link](https://pubmed.ncbi.nlm.nih.gov/8815760/)
[^2]: US National Heart, Lung, and Blood Institute, "Cardiac Arrhythmia Suppression Trial (CAST)", a description of the study. [Link](https://biolincc.nhlbi.nih.gov/studies/cast)
[^3]: "Review of the Cardiac Arrhythmia Suppression Trial (CAST)", Cardiology Trials. [Link](https://cardiologytrials.substack.com/p/review-of-the-cardiac-arrhythmia)
[^4]: "Final report from the CAST study", *NEJM Journal Watch*, 1991, on the paper by Debra Echt and colleagues in the *New England Journal of Medicine*. [Link](https://clinician.nejm.org/final-report-cast-study-JW199103220000001)
[^5]: Henry Greenberg and colleagues, "Interaction of ischaemia and encainide/flecainide treatment: a proposed mechanism for the increased mortality in CAST I", *British Heart Journal*, 1995. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC484119)
[^6]: "The Cardiac Arrhythmia Suppression Trial II", American College of Cardiology, a summary. [Link](https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2010/02/23/18/58/CASTII)
[^7]: Jeffrey Anderson and colleagues, "Impact of the Food and Drug Administration approval of flecainide and encainide on coronary artery disease mortality: putting *Deadly Medicine* to the test", *American Journal of Cardiology*, 1997. [Link](https://scholars.houstonmethodist.org/en/publications/impact-of-the-food-and-drug-administration-approval-of-flecainide/)
[^8]: Philip Barter and colleagues, on the deaths in the ILLUMINATE trial of torcetrapib, *Journal of Lipid Research*, 2012. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC3466012)
[^9]: The Action to Control Cardiovascular Risk in Diabetes Study Group, "Effects of intensive glucose lowering in type 2 diabetes", *New England Journal of Medicine*, 2008. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC4551392)
[^10]: Writing Group for the Women's Health Initiative Investigators, "Risks and benefits of estrogen plus progestin in healthy postmenopausal women", *JAMA*, 2002. [Link](https://www.sjsu.edu/faculty/gerstman/misc/whi2002.pdf)
[^14]: Jacques Rossouw, "Postmenopausal hormone therapy for disease prevention: have we learned any lessons from the past?", *Clinical Pharmacology & Therapeutics*, 2008. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC2659533)
[^15]: Kenji Omae and colleagues, "US Food and Drug Administration accelerated approval program for nononcology drug indications between 1992 and 2018", *JAMA Network Open*, 2022. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC9463606)
[^11]: Chul Kim and Vinay Prasad, "Strength of validation for surrogate end points used in the US Food and Drug Administration's approval of oncology drugs", *Mayo Clinic Proceedings*, 2016. [Link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5104665)
[^12]: Mark Ebell and Henry Barry, both physicians, "Why physicians should not prescribe aducanumab for Alzheimer disease", *American Family Physician*, 2022. [Link](https://www.aafp.org/afp/2022/0400/p353)
[^13]: "Study of medical practices in a leading journal", on Vinay Prasad and colleagues, "A decade of reversal: an analysis of 146 contradicted medical practices", *Mayo Clinic Proceedings*, 2013. [Link](https://www.eurekalert.org/news-releases/724095)

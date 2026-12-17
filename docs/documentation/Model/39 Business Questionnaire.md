---
title: Business Questionnaire
permalink: /documentation/Model/Business-Questionnaire/
description: Let AI read an analysis model and ask what only the business knows, such as records left out of totals, currencies, the fiscal year and what a term means, and write the answers into the model's semantics.
createTime: 2026/12/16 22:30:00
---

# Business Questionnaire

A model built from tables knows column names and types, but not the conventions everyone in the business takes for granted: that sales totals leave out cancelled and test orders, which currency the amounts are in, when the fiscal year starts, or what one row of the fact table stands for. The AI Agent cannot read these from the data, so it guesses or asks every user.

The business questionnaire puts these questions to the person who builds the model. AI reads the model, asks only what the model does not answer yet, and writes each answer into the model's semantics: descriptions, aliases, units, default dates and **Excluded by default**. The AI Agent then follows them in every answer from that model.

![How an answer travels: the answer leaves out Status Cancelled and Test; after saving, Sales, Cost, Quantity and Fact Count carry Excluded by default and Status gets a sentence in its description; the AI Agent then adds Status not in Cancelled, Test to "Sales by region in June" and says so, but adds no filter to "How many orders were cancelled?"](./images/business-questionnaire-flow.svg)

You need **Edit** on the model, and AI must be available to you. Otherwise the tab does not appear.

## Generate the questions

1. Open the model in the modeler. If it is new, save it first.
2. In the bar at the bottom of the canvas, click **Business questionnaire**. The tab shows how many questions are done, such as `1/9`.
3. Click **Generate questions**. Reading the model takes about half a minute.

![Business questionnaire panel with Done 0 / 9, seven questions under Business conventions, such as whether totals leave out Status Cancelled and Test, the fiscal year start and the currency of Sales and Cost, and two under Fields and terms](./images/business-questionnaire-list.png)

The questions come most important first, in two groups:

- **Business conventions**: questions with choices, such as which records to leave out, which date counts, a unit, or how a measure adds up.
- **Fields and terms**: questions you answer in your own words, such as what one row means, a term used in the business, or what the model covers.

There are up to 20 questions in one round. Questions whose answer is already in the model, for example a unit that is already set, are not asked. A model with more than 800 objects is refused with *This model is too large for the questionnaire for now.*

The questionnaire belongs to the model. Everyone who edits the model sees the same questions and answers, it follows the model when the model is renamed, and it is deleted with the model.

## Answer a question

Click a question to open it. Below the question, AI says why it asks; the links name the model objects it is about, and the target icon in front of a link selects that object on the canvas.

![The question whether totals of Sales, Cost, Quantity and Fact Count leave out Status Cancelled and Test, answered with Cancelled and Test ticked and a note, and the result line Written: records whose Status is Cancelled, Test are left out by default, measures: 4](./images/business-questionnaire-answer.png)

Choose an option, tick several, or type **Your answer**, and add a note if it helps. Then:

| Button | What happens |
| --- | --- |
| **Save answer** | AI turns the answer into changes to the model and says what it wrote, such as *Written: records whose "Status" is Cancelled, Test are left out by default, measures: 4*. |
| **Not sure, skip** | The question is marked **Skipped** and counts as done. Nothing is written. |
| **Withdraw answer** | What the answer wrote is taken out of the model again, and the question is open again. |
| **Answer later** | Opens a skipped question again. |

To change an answer, choose another option and click **Save answer** again. What the old answer wrote is replaced.

If an answer cannot be turned into a change, the answer is still kept, and the card says *Could not change the model from this answer:* with the reason. Under *Needs your attention:* AI lists what a person has to do, for example change a measure's aggregation to match the answer.

## What an answer writes

| Question about | Written into the model |
| --- | --- |
| Records left out of totals | **Excluded by default** on the measures, such as *Store Sales / Status is Cancelled, Test*, and a sentence in the description of the field. Calculated measures cannot carry it. |
| Which measure a common word means | An alias on the chosen measure, removed from the others, and a sentence in the descriptions of the others. |
| Which date counts | The model's **Default time dimension**, or the **Default time field** of the measures. |
| Unit or currency | **Unit** of the measures. |
| Whether higher is better | **Direction** of the measure. |
| Dimensions a measure is usually split by | **Recommended dimensions**. |
| Fiscal year, start of the week | A line in the model **Description**. |
| How a measure adds up across rows | A sentence in the measure's description. The **Aggregation type** is not changed, because that would change the numbers; *Needs your attention:* asks you to check it yourself. |
| Meaning of a field, a business term | The field's description, or its aliases. |
| What the model covers | The model **Description**, if it is empty. |

![Business semantics of the Sales measure after the answer was saved: Excluded by default shows Store Sales / Status is Cancelled, Test with a remove button](./images/measure-excluded-by-default.png)

Answers add to descriptions and aliases; they never replace text someone wrote. The properties are described in [Business Semantics for AI](/documentation/Model/Business-Semantics-for-AI/).

## Save the model

An answer is saved as soon as you click **Save answer**, but its changes go into the open model like your own edits: the model is marked unsaved, and **Undo** takes them back. Save the model to make them count for the AI Agent.

If you close the model without saving, the panel says *1 answer(s) are not in the model yet.* the next time. **Write them in** applies them again; then save. A change is not written when someone edited that field after the answer was given, and the card says how many changes were left out that way.

## When the model changes

After you add tables, measures or fields, the panel says *The model has changed. You can check for new questions.* **Check for new questions** asks about what is new; answered questions stay as they are.

A question whose objects were deleted or renamed moves to **No longer valid**, with *The objects this question is about have changed. The answer is kept.*

## How the AI Agent uses the answers

The answers work through the model's semantics, so they apply to every question asked about the model, by anyone who can use it.

**Excluded by default** is applied as a filter: "Sales by region in June" is computed without cancelled and test orders, and the answer states the filter so that the reader knows. The filter is not applied when the question is about the left-out records: when it names one of the values ("How many orders were cancelled?"), filters or groups by that field ("Sales by status"), or asks to include them ("Sales including test orders").

To check an answer, ask the AI Agent a question that depends on it and read the filters and the date basis under **Technical details**.

## Related topics

- [Business Semantics for AI](/documentation/Model/Business-Semantics-for-AI/)
- [Model Diagnostics](/documentation/Model/Model-Diagnostics/)
- [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/)

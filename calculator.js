/**
 * Calculate how many hours of work a purchase costs
 * @param {number} price - The purchase price
 * @param {number} hourlyWage - The user's hourly wage
 * @returns {number} Hours of work (rounded to 2 decimal places)
 */
export function calculateHours(price, hourlyWage) {
  const hours = price / hourlyWage;
  return Math.round(hours * 100) / 100;
}

/**
 * Convert yearly salary to hourly wage
 * Assumes 40 hours/week, 52 weeks/year = 2080 hours
 */
export function yearlyToHourly(yearlySalary) {
  return Math.round((yearlySalary / 2080) * 100) / 100;
}

/**
 * Get a sarcastic remark based on hours of work
 */
export function getSarcasticRemark(hours) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  if (hours < 0.5) {
    return pick([
      "Pocket change. Go wild, you absolute baller.",
      "That's like... a coffee break. Just buy it.",
      "Your couch cushions called. They've got this covered.",
      "Blink and you've earned it. Literally.",
      "This costs less than your daily caffeine addiction."
    ]);
  } else if (hours < 1) {
    return pick([
      "Less than an hour? Treat yourself, king/queen.",
      "One meeting. That's all this costs. ONE MEETING.",
      "You've wasted more time deciding what to watch on Netflix.",
      "Your bathroom breaks today cost more than this.",
      "Do it. Life is short. Your lunch break is shorter."
    ]);
  } else if (hours < 2) {
    return pick([
      "A couple hours of soul-crushing labor. Could be worse.",
      "That's like two episodes of a show you're not even paying attention to.",
      "Your commute is longer than this. Just saying.",
      "Two hours? That's basically a long meeting with snacks.",
      "You've spent more time arguing on the internet for free."
    ]);
  } else if (hours < 4) {
    return pick([
      "Half a workday. Hope it sparks joy or whatever.",
      "That's your entire morning, gone. Poof. For THIS.",
      "Alexa, play 'Money' by Pink Floyd.",
      "Your ancestors worked the fields for this?",
      "Four hours of pretending to be productive. Is it worth it?"
    ]);
  } else if (hours < 8) {
    return pick([
      "A full day's work. Better be life-changing.",
      "Eight hours. That's a whole shift. An ENTIRE shift.",
      "Congratulations, you just worked a day for... this.",
      "One day of your life you'll never get back. Choose wisely.",
      "That's 480 minutes. I counted. You're welcome."
    ]);
  } else if (hours < 20) {
    return pick([
      "Multiple days of your finite existence. No pressure.",
      "That's like... several days. Are you okay?",
      "Your boss thanks you for funding this purchase.",
      "Days of work. DAYS. Let that sink in.",
      "This better come with a lifetime warranty and a hug."
    ]);
  } else if (hours < 40) {
    return pick([
      "A whole week of work. Sleep on it. Then sleep on it again.",
      "One full week. 40 hours. That's literally your whole job that week.",
      "A WEEK?! Do you even like yourself?",
      "Seven days of labor. What are you, building a pyramid?",
      "That's a vacation's worth of work for something that isn't a vacation."
    ]);
  } else if (hours < 80) {
    return pick([
      "Two weeks?! That's a vacation you're NOT taking.",
      "Half a month of work. Your retirement account is crying.",
      "Two weeks! That's an entire pay period. Gone. Vanished.",
      "Might as well tattoo 'I make questionable decisions' on your forehead.",
      "That's 80 hours. I'm not mad, just disappointed."
    ]);
  } else if (hours < 160) {
    return pick([
      "A month of labor. Your future self is judging you.",
      "A MONTH?! That's rent! That's groceries! That's... choices.",
      "30 days of work. You could've learned a language instead.",
      "One whole month. The calendar flipped. For THIS.",
      "Your savings account just sent a breakup text."
    ]);
  } else if (hours < 500) {
    return pick([
      "Months of work. Have you considered just staring at a wall instead? It's free.",
      "MONTHS. Plural. Multiple months. Are you a billionaire?",
      "That's a whole season of your life. Like, actual seasons changed.",
      "You could've had a really nice vacation. Or ten okay vacations.",
      "At this point, is this a purchase or a lifestyle commitment?"
    ]);
  } else if (hours < 2000) {
    return pick([
      "At this point, just set your money on fire. Same vibe.",
      "A YEAR?! That's not a purchase, that's a life decision.",
      "You'd work an entire year for this. AN ENTIRE YEAR.",
      "This costs a year of your life. Read that again. Slowly.",
      "One year. 365 days. 8,760 hours of existence. For THIS."
    ]);
  } else {
    return pick([
      "This costs YEARS of your life. Are you buying a house or a yacht?",
      "Multiple YEARS. This better grant immortality.",
      "You're basically selling years of your life. Is it worth it? (Spoiler: no)",
      "At this rate, you'll be working until the heat death of the universe.",
      "Congratulations, this purchase has its own mortgage."
    ]);
  }
}

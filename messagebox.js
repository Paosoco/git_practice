function getZodiacMessage(day, month) {
    // normalize input
    const m = month.toLowerCase();

    // map month names to numbers
    const months = {
        january: 1,
        february: 2,
        march: 3,
        april: 4,
        may: 5,
        june: 6,
        july: 7,
        august: 8,
        september: 9,
        october: 10,
        november: 11,
        december: 12
    };

    const monthNum = months[m];
    if (!monthNum) {
        return "That doesn’t look like a valid month.";
    }

    // convert birthday to a "MMDD" number for easy comparison
    const birthday = monthNum * 100 + day;

    // zodiac ranges (start <= date <= end OR wrapping ranges handled separately)
    if ((birthday >= 120 && birthday <= 131) || (birthday >= 201 && birthday <= 218)) {
        return "♒ Aquarius: Independent, creative, and forward-thinking! Lift up your hearts / Each new hour holds new chances / For a new beginning.";
    }
    if (birthday >= 219 && birthday <= 320) {
        return "♓ Pisces: Compassionate, empathetic, and deeply intuitive. Never doubt that a small group of thoughtful, concerned citizens can change the world. Indeed, it is the only thing that ever has.";
    }
    if (birthday >= 321 && birthday <= 419) {
        return "♈ Aries: Bold, ambitious, and full of fiery energy! You can’t just sit there and wait for people to give you that golden dream. You have to go out there and make it happen.";
    }
    if (birthday >= 420 && birthday <= 520) {
        return "♉ Taurus: Strong, grounded, and full of determination. Slow and steady doesn't just win—it publishes";
    }
    if (birthday >= 521 && birthday <= 620) {
        return "♊ Gemini: Curious, adaptable, and full of ideas. The important thing is not to stop questioning. Curiosity has its own reason for existing. One cannot help but be in awe when he contemplates the mysteries of eternity, of life, of the marvelous structure of reality. It is enough if one tries merely to comprehend a little of this mystery every day";
    }
    if (birthday >= 621 && birthday <= 722) {
        return "♋ Cancer: Nurturing, caring, and deeply emotional. The greatest disease in the West today is not TB or leprosy; it is being unwanted, unloved and uncared for. We can cure physical diseases with medicine, but the only cure for loneliness, despair and hopelessness is love.";
    }
    if (birthday >= 723 && birthday <= 822) {
        return "♌ Leo: Radiant, confident, and full of warmth! One should train in deeds of merit—generosity, a balanced life, developing a loving mind—that yield long-lasting happiness.";
    }
    if (birthday >= 823 && birthday <= 922) {
        return "♍ Virgo: Detail-oriented, thoughtful, and dependable. I think that we have already done too much toward banishing the pleasant things from life by thinking that there is some opposition between living and providing the means of living. We waste so much time and energy that we have little left over in which to enjoy ourselves. Power and machinery, money and goods, are useful only as they set us free to live. They are but means to an end.";
    }
    if (birthday >= 923 && birthday <= 1022) {
        return "♎ Libra: Balanced, charming, and always seeking harmony. This is the lesson: never give in, never give in, never, never, never, never—in nothing, great or small, large or petty—never give in except to convictions of honour and good sense. Never yield to force; never yield to the apparently overwhelming might of the enemy";
    }
    if (birthday >= 1023 && birthday <= 1121) {
        return "♏ Scorpio: Passionate, mysterious, and strong-willed. You must be willing to let go of the life you planned so as to have the life that is waiting for you";
    }
    if (birthday >= 1122 && birthday <= 1221) {
        return "♐ Sagittarius: Adventurous, optimistic, and free-spirited. The universe is full of magical things patiently waiting for our senses to grow sharper.";
    }
    // Capricorn wraps around the year: Dec 22–Jan 19
    if ((birthday >= 1222 && birthday <= 1231) || (birthday >= 101 && birthday <= 119)) {
        return "♑ Capricorn: Determined, disciplined, and wise.";
    }

    return "Hmm, that date doesn’t seem to fit.";
}

// ✅ Examples:
console.log(getZodiacMessage(25, "January"));  // Aquarius
console.log(getZodiacMessage(10, "March"));   // Pisces
console.log(getZodiacMessage(15, "August"));
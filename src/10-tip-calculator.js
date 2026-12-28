/**
 * 🍽️ TipEasy - Restaurant Tip Calculator
 *
 * You're building TipEasy, an app that helps diners calculate the right
 * tip based on how they'd rate their dining experience. No more awkward
 * mental math at the table!
 *
 * Service Rating → Tip Percentage:
 *   - 1 (terrible)  → 5%
 *   - 2 (poor)      → 10%
 *   - 3 (okay)      → 15%
 *   - 4 (good)      → 20%
 *   - 5 (excellent) → 25%
 *
 * Return an object with:
 *   - tipPercentage: the percentage as a number (e.g., 15)
 *   - tipAmount: the calculated tip rounded to 2 decimal places
 *   - totalAmount: bill + tip rounded to 2 decimal places
 *
 * Rules:
 *   - If billAmount is 0 or negative, return null
 *   - If serviceRating is not an integer from 1 to 5, return null
 *
 * Example:
 *   calculateTip(50, 4)
 *   → { tipPercentage: 20, tipAmount: 10.00, totalAmount: 60.00 }
 *
 * @param {number} billAmount - The bill amount in dollars
 * @param {number} serviceRating - Service rating from 1 to 5
 * @returns {{ tipPercentage: number, tipAmount: number, totalAmount: number } | null}
 */
export function calculateTip(billAmount, serviceRating) {
  // if(billAmount <= 0 || !/[1-5]/.test(serviceRating)) return null;
  // can't catch 3.5
  
  const tipPersentage = {
    1:5, 2:10, 3:15, 4:20, 5:25
  }
  if (billAmount <= 0 || !(serviceRating in tipPersentage)) return null;
  // if (billAmount <= 0 || !Object.hasOwn(tipPersentage, serviceRating)) return null;

  let tip = Number((billAmount * tipPersentage[serviceRating] / 100).toFixed(2))

  return { tipPercentage: tipPersentage[serviceRating], tipAmount: tip, totalAmount: billAmount + tip }
}

/*
The takeaway:
- Use in when you want to know whether a property is accessible, including through inheritance.
- Use Object.hasOwn() when you want to know whether an object directly owns a property.
*/

'use strict';
/* Mathematics lessons, one per official UTME topic (v2.3.0).
   L(topic, title, sections[[heading, text]], example, checks[[question, options, answerIndex, explanation]]) */
const L=(topic,title,body,example,qs)=>({topic,title,duration:'15–25 min',body,example,questions:qs.map(([q,o,a,e])=>({q,o,a,e}))});

const LESSONS_MATHS=[
L('Number bases and modular arithmetic','Number bases and modular arithmetic',[
 ['Place value in base b','In base b the digits (0 to b−1) have place values 1, b, b², b³… So 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11. To convert to base ten, multiply each digit by its place value and add.'],
 ['Base ten to base b','Divide repeatedly by b and write the remainders from last to first. 29 ÷ 2 gives remainders 1,0,1,1,1, so 29 = 11101₂. For fractional parts, multiply the fraction by b repeatedly and read off the whole parts.'],
 ['Operations in a base','Add and multiply as usual, but carry when you reach b. In base 5, 4 + 3 = 7 = 1×5 + 2, so write 2 and carry 1. Easiest method: convert to base ten, calculate, convert back, then check.'],
 ['Modular arithmetic','a ≡ b (mod m) means a and b leave the same remainder when divided by m. Addition, subtraction and multiplication can be performed first and the result reduced modulo m. For a negative result, add a multiple of m to obtain the least non-negative residue. Modular division is not ordinary division: ax ≡ b (mod m) has a unique solution modulo m only when a has a multiplicative inverse modulo m, which occurs when gcd(a,m)=1. If the gcd is greater than 1, there may be no solution or several residue-class solutions. Example: 7×5=35 and 35=4×8+3, so 7×5≡3 (mod 8). Think of a clock with m hours.'],
 ['Four operations in non-decimal bases','Addition and subtraction require carrying or borrowing at the base. In base 5: 24₅ + 13₅ = 42₅. For subtraction, 324₅ − 143₅ = 131₅. Multiplication: 23₄ × 12₄ = 1002₄. Division: 132₅ ÷ 3₅ = 24₅. Convert to base ten to verify, but practise written base arithmetic as well.'],
 ['Fractional base conversion','For a base-ten fraction, repeatedly multiply the fractional part by b and record each integer part. Example: 0.625×2=1.25 (record 1); 0.25×2=0.5 (record 0); 0.5×2=1.0 (record 1). Hence 0.625₁₀=0.101₂. To convert back, 0.101₂=1/2+1/8=0.625.'],
 ['Subtract across a zero','Find 203₅ − 24₅. Three units cannot give four. Exchange one twenty-five for five fives. Pass one of those fives into the units, leaving one twenty-five, four fives and eight units. Now subtract the four units and two fives. The answer is 124₅. Check in decimal with 53 − 14 = 39.'],
 ['Multiply with carries','Work out 23₄ × 12₄. Multiply by 2 first. Twice 3 is 6 so write 2 and carry 1. Twice 2 plus the carry is 5, giving 112₄ as the first row. The next digit represents four, so shift 23₄ one place to get 230₄. Add the two rows in base four to get 1002₄. Check 11 × 6 = 66 in decimal.'],
 ['Divide and check the quotient','For 132₅ ÷ 3₅ start with 13₅ because 1 is too small. Eight units divided by three give 2 remainder 2. Bring down the last digit. The new partial dividend 22₅ is twelve, so write 4 with no remainder. Check 24₅ × 3₅ = 132₅. When division is not exact, add the remainder back after multiplying.'],
 ['Convert across two nondecimal bases','Convert 132₄ to base five. Expand using the old place values first. 1 × 16 + 3 × 4 + 2 = 30. Divide 30 by 5 to get 6 remainder 0, then 6 by 5 to get 1 remainder 1. The last quotient 1 fits in a digit. Read back to get 110₅. Check 25 + 5 = 30. Never read the original digits as decimal 132.'],
 ['Recognise a recurring fraction','Try converting 1/3 to binary. Doubling gives 2/3, so write 0 after the point. Doubling again gives 4/3, so write 1 and keep 1/3. The original remainder has returned. The same two steps repeat forever, giving 0.010101…₂. Contrast 1/4, where two doublings leave zero remainder and the result terminates at 0.01₂.'],
 ['Sum residues and reduce a negative difference','On a 7-day cycle, 31 days and 19 days leave remainders 3 and 5. Adding gives 8, which reduces to 1. For 19 − 31, use 5 − 3 = 2. The unreduced result −12 also gives 2 after adding 14. The least nonnegative residue must be between 0 and 6.'],
 ['Multiply residues','Find the last digit of 47 × 38 without finding the full product. Reduce each factor modulo 10 and multiply 7 × 8 = 56. Reduce once more to get 6. This works because the discarded tens still produce multiples of ten in every other term of the expansion.']
],'321₅ + 43₅: 321₅ = 86 and 43₅ = 23, total 109. 109 ÷ 5 = 21 r 4; 21 ÷ 5 = 4 r 1; 4 ÷ 5 = 0 r 4. So the answer is 414₅.',[
 ['Convert 1101₂ to base ten.',['11','13','15','9'],1,'8 + 4 + 0 + 1 = 13.'],
 ['Express 25 in base 2.',['10011₂','11001₂','11010₂','10101₂'],1,'25 = 16 + 8 + 1, which is 11001₂.'],
 ['Evaluate 9 + 8 (mod 5).',['1','2','3','4'],1,'17 = 3×5 + 2, so the remainder is 2.'],
 ["Convert 231₄ to base ten.",["45","39","33","27"],0,"Use place values 16, 4 and 1. The expansion is 2×16 + 3×4 + 1 = 45."],
 ['Subtract 143₅ from 324₅.',['131₅','221₅','231₅','141₅'],0,'Expand both numbers using powers of five. Subtract 48 from 89 to get 41. One 25, three fives and one unit give 131₅.'],
 ['Multiply 23₄ by 12₄.',['1002₄','112₄','302₄','1102₄'],0,'The factors are 11 and 6 in decimal. Their product 66 is 64 + 2. Keep both empty places for sixteens and fours to get 1002₄.'],
 ['Divide 11010₂ by 10₂.',['1101₂','1011₂','1110₂','1001₂'],0,'The divisor 10₂ means two. Dividing an even binary integer by two shifts every digit one position right, giving 1101₂. Check that 13 × 2 = 26.'],
 ['Convert 0.625₁₀ to base two.',['0.101₂','0.110₂','0.011₂','0.100₂'],0,'Double 0.625 to get 1.25. Record 1 and double 0.25 to get 0.5. Record 0 and double 0.5 to get 1. Read the digits in order as 0.101₂.'],
 ['Evaluate 132₅ ÷ 3₅.',['24₅','34₅','14₅','42₅'],0,'Expand 132₅ as 25 + 15 + 2 = 42. Divide by 3 to get 14. Two fives plus four units give 24₅.'],
 ['Evaluate (38+27) modulo 9.',['1','2','3','4'],1,'38+27=65=7×9+2, so the least non-negative residue is 2.'],
 ['Find the least non-negative residue of 14−23 modulo 6.',['3','−3','4','5'],0,'14−23=−9; adding 12 gives 3, and −9≡3 (mod 6).'],
 ['Evaluate 7×11 modulo 5.',['1','2','3','4'],1,'Reduce first. The residues of 7 and 11 are 2 and 1 respectively. Their product leaves 2 upon division by 5.'],
 ['Find the least positive solution of 3x≡6 (mod 9).',['1','2','3','6'],1,'3x≡6 (mod 9) gives x≡2 (mod 3); the least positive solution is 2.'],
 ['Solve 5x≡3 (mod 7).',['x≡1 (mod 7)','x≡2 (mod 7)','x≡3 (mod 7)','x≡4 (mod 7)'],1,'The inverse of 5 modulo 7 is 3 because 5×3≡1. Thus x≡3×3≡9≡2 (mod 7).']]),

L('Fractions, decimals, approximations and percentages','Fractions, decimals, approximations and percentages',[
 ['Fractions and decimals','Add or subtract fractions with a common denominator. Multiply fractions straight across; divide by multiplying by the reciprocal. Convert a fraction to a decimal by dividing the top by the bottom. For terminating decimals, write the digits over 10, 100, 1,000, etc., then simplify. For recurring decimals, let x equal the recurring decimal, multiply by a power of 10 to align the repeating parts, subtract, and solve. Example: x=0.272727…; 100x=27.272727…; 99x=27, so x=3/11.'],
 ['Decimal operations and order','For addition and subtraction, align decimal points before operating. For multiplication, multiply as whole numbers then place the decimal point using the total number of decimal places in the factors. For division by a decimal, multiply both dividend and divisor by the same power of ten to make the divisor a whole number. Follow brackets and the normal order of operations.'],
 ['Rounding and bounds','To round to a given decimal place or significant figure, inspect the next digit: 0–4 leaves the last retained digit unchanged; 5–9 increases it by one. If a measurement is rounded to the nearest unit u, the original value lies from the rounded value minus u/2 (inclusive) to the rounded value plus u/2 (exclusive). For example, 4.7 cm to the nearest 0.1 cm means 4.65≤length<4.75 cm.'],
 ['Significant figures and decimal places','Significant figures start at the first non-zero digit. 0.004507 to 2 s.f. is 0.0045. Decimal places count digits after the point: 3.4567 to 2 d.p. is 3.46. Look at the next digit: 5 or more rounds up.'],
 ['Percentages, profit and loss','Percentage = part ÷ whole × 100. Profit % = profit ÷ cost price × 100; loss % likewise. Selling price after a 10% loss = 90% of cost price. Percentage error = error ÷ true value × 100.'],
 ['Simple interest, ratio, VAT and shares','Simple interest I = PRT/100. To share in the ratio a : b, divide by (a + b) and multiply by each part. VAT is a percentage of the price added on top. Shares: dividend = number of shares × dividend per share.'],
 ['Worked fraction and decimal operations','Addition: 2/3+5/6=4/6+5/6=3/2. Multiplication: 3/5×10/9=2/3. Division: 7/8÷14/15=7/8×15/14=15/16. For decimal division, shift both numbers equally: 2.4÷0.06=240÷6=40.'],
 ['Percentage error','Percentage error = |measured−true|/true ×100%. Example: measured 9.8 cm and true 10 cm gives 0.2/10×100=2%.'],
 ['Proportion, rates, VAT and shares','A rate compares different units, e.g. speed=distance/time and unit price=cost/quantity. Direct proportion y=kx; inverse proportion y=k/x. VAT=rate×taxable price; total=price+VAT. Example: 7.5% VAT on ₦50,000 is ₦3,750, total ₦53,750. Dividend=number of shares×dividend per share.'],
 ['Successive percentage changes','For successive increases or decreases, apply each percentage to the current value, not always the original. A 10% decrease followed by a 15% decrease leaves 0.90×0.85=0.765 of the original, a total decrease of 23.5%. A percentage increase followed by an equal percentage decrease does not restore the starting value.'],
 ['Ratio, direct and inverse proportion','To divide a quantity in a:b:c, add the ratio parts and multiply the total by each part divided by that sum. In direct proportion y=kx, so y₁/x₁=y₂/x₂. In inverse proportion y=k/x, so x₁y₁=x₂y₂. For example, if 6 workers take 15 days, 10 equally productive workers take 6×15/10=9 days.'],
 ['Rates, interest and financial applications','A rate is a quantity per unit, such as km/h, naira per kilogram or items per minute; convert units before comparing rates. Simple interest I=PRT/100 and amount A=P+I. A discount is subtracted from the marked price before any separately stated VAT is added. If a VAT-inclusive total is given, divide by 1+the VAT rate to recover the pre-VAT price. For shares, dividend income=number of shares×dividend per share; dividend yield=annual dividend per share ÷ purchase price per share ×100%.']
],'A phone costs ₦80,000 and is sold at a 15% profit. Selling price = 115/100 × 80,000 = ₦92,000.',[
 ['Express 0.0072458 to 3 significant figures.',['0.00725','0.0072','0.00724','0.007246'],0,'The first 3 s.f. are 7, 2, 4; the next digit 5 rounds the 4 up to give 0.00725.'],
 ['Find the simple interest on ₦20,000 at 5% for 3 years.',['₦3,000','₦2,000','₦300','₦30,000'],0,'I = 20,000 × 5 × 3 / 100 = ₦3,000.'],
 ['Share ₦7,200 in the ratio 1 : 2 : 3. The largest share is ___.',['₦3,600','₦2,400','₦1,200','₦4,800'],0,'3/6 × 7,200 = ₦3,600.'],
 ["A price is increased by 20% and then reduced by 20%. The net change is:",["4% decrease","No change","4% increase","8% decrease"],0,"1.2×0.8=0.96, so the final price is 96% of the original."],
 ['Calculate 3/4−2/5.',['7/20','1/5','5/9','1/20'],0,'15/20−8/20=7/20.'],
 ['Evaluate 7/8÷14/15.',['15/16','49/120','16/15','7/15'],0,'7/8×15/14=15/16.'],
 ['Calculate 2.4÷0.06.',['40','4','0.4','400'],0,'240÷6=40.'],
 ['Measured length is 9.8 cm; true length is 10 cm. Find percentage error.',['2%','0.2%','20%','98%'],0,'|9.8−10|/10×100=2%.'],
 ['A ₦50,000 item attracts 7.5% VAT. Find the total price.',['₦53,750','₦57,500','₦50,750','₦46,250'],0,'VAT=₦3,750; total=₦53,750.'],
 ['Evaluate 12.48 + 3.7 − 0.965.',['15.215','15.315','16.215','14.215'],0,'Align decimal points: 12.480+3.700−0.965=15.215.'],
 ['Evaluate 2.4 × 0.35.',['0.84','8.4','0.084','84'],0,'24×35=840; there are three decimal places in the factors, so the product is 0.840=0.84.'],
 ['Express 0.363636… as a fraction in its lowest terms.',['4/11','3/11','36/100','11/3'],0,'Let x=0.363636…; 100x=36.363636…; subtracting gives 99x=36, hence x=36/99=4/11.'],
 ['A length is 4.7 cm when measured to the nearest 0.1 cm. Which interval contains its actual value?',['4.65≤L<4.75','4.6≤L<4.8','4.69≤L<4.71','4.7≤L<4.8'],0,'Half of 0.1 is 0.05, so the lower bound is 4.65 cm inclusive and the upper bound is 4.75 cm exclusive.'],
 ['Round 18.746 to 2 decimal places.',['18.75','18.74','18.70','18.80'],0,'The third decimal digit is 6, so the hundredths digit 4 rounds up to 5.'],
 ['A price of ₦8,000 is reduced by 15%. Find the new price.',['₦6,800','₦7,200','₦6,500','₦7,000'],0,'15% of ₦8,000 is ₦1,200; subtracting gives ₦6,800.'],
 ['A marked price of ₦24,000 is reduced by 10% and then by a further 15%. Find the final price.',['₦18,360','₦18,000','₦20,400','₦19,200'],0,'Apply the reductions successively: 24,000×0.90×0.85=₦18,360. The total reduction is 23.5%, not 25%.'],
 ['A quantity increases from 480 to 540. Find the percentage increase.',['12.5%','10%','60%','112.5%'],0,'Increase=60; percentage increase=60/480×100=12.5%.'],
 ['Share ₦8,400 in the ratio 2:3:7. Find the largest share.',['₦4,900','₦4,200','₦3,500','₦2,800'],0,'Total parts=12; largest share=7/12×₦8,400=₦4,900.'],
 ['Five identical notebooks cost ₦750. What is the cost of eight notebooks at the same rate?',['₦1,200','₦1,000','₦1,250','₦900'],0,'Direct proportion: one notebook costs ₦150; eight cost 8×₦150=₦1,200.'],
 ['Six workers complete a job in 15 days. How long would 10 equally productive workers take?',['9 days','10 days','25 days','4 days'],0,'For a fixed job, workers×days is constant: 6×15=10×d, so d=9 days.'],
 ['Find the amount on ₦36,000 invested at 7.5% simple interest for 2 years.',['₦41,400','₦5,400','₦40,500','₦42,000'],0,'I=36,000×7.5×2/100=₦5,400; amount=36,000+5,400=₦41,400.'],
 ['A bill of ₦43,000 includes VAT at 7.5%. Find the price before VAT.',['₦40,000','₦39,775','₦46,225','₦40,500'],0,'Inclusive total=1.075×pre-VAT price; 43,000/1.075=₦40,000.'],
 ['A person buys 200 shares at ₦15 each and receives an annual dividend of ₦1.20 per share. Find the dividend yield.',['8%','6%','12%','16%'],0,'Yield=1.20/15×100=8%. The total dividend is 200×₦1.20=₦240.'],
 ['An article bought for ₦7,500 is sold for ₦8,625. Find the percentage profit.',['15%','12.5%','18%','20%'],0,'Profit=₦1,125; profit percentage=1,125/7,500×100=15%.'],
 ['After a 12% discount, a radio sells for ₦17,600. Find its marked price.',['₦20,000','₦19,712','₦18,000','₦22,000'],0,'ₙ₦17,600 is 88% of the marked price; marked price=17,600/0.88=₦20,000.'],
 ['Simplify the ratio 1.5 kg : 600 g.',['5:2','3:6','15:6','2:5'],0,'Convert to the same unit: 1,500 g:600 g=1500:600=5:2.'],
 ['Evaluate 5/6+7/9. Give the answer in its lowest terms.',['29/18','12/15','19/18','1/18'],0,'The LCM is 18: 15/18+14/18=29/18.'],
 ['Evaluate 0.804−0.0675.',['0.7365','0.7465','0.7375','0.7315'],0,'Align decimal places: 0.8040−0.0675=0.7365.'],
 ['A vehicle travels 150 km in 2.5 hours. Find its average speed in m/s.',['16⅔ m/s','60 m/s','15 m/s','25 m/s'],0,'150/2.5=60 km/h; 60×1000/3600=16⅔ m/s.'],
 ['The simple interest on ₦12,000 for 4 years is ₦2,400. Find the annual rate.',['5%','4%','6%','8%'],0,'R=100I/(PT)=100×2,400/(12,000×4)=5%.'],
 ['A trader sells an item for ₦9,600 at a loss of 20%. Find the cost price.',['₦12,000','₦11,520','₦10,800','₦8,000'],0,'Selling price is 80% of cost price; cost price=9,600/0.8=₦12,000.']]),

L('Indices, logarithms and surds','Indices, logarithms and surds',[
 ['Laws of indices','aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ; a^(1/n) is the nth root of a.'],
 ['Equations with indices','Write both sides with the same base, then equate the powers. 2^(x+1) = 32 = 2⁵, so x + 1 = 5 and x = 4.'],
 ['Logarithms','log_a N = x means aˣ = N. Laws: log(xy) = log x + log y; log(x/y) = log x − log y; log xⁿ = n log x; log_a a = 1; log 1 = 0. Change of base: log_a N = log N / log a.'],
 ['Surds','A surd is an irrational root such as √2. Simplify √48 = √(16×3) = 4√3. Rationalise by multiplying by the conjugate: 1/(√3 − 1) = (√3 + 1)/2. Also (a + √b)(a − √b) = a² − b.'],
 ['Standard form','Write a number as A×10ⁿ, where 1≤A<10. Thus 72,500=7.25×10⁴ and 0.0000725=7.25×10⁻⁵. For multiplication add exponents; for division subtract exponents.'],
 ['Logarithms and indices','With a>0, a≠1 and N>0, aˣ=N is equivalent to log_a N=x. For example log₄64=3 because 4³=64. Change of base: log_a N=log N/log a=log_b N/log_b a.'],
 ['Operations on surds','Simplify first, then combine like surds: 2√3+5√3=7√3. Multiply: √2×√8=4. Divide: 6√12/(3√3)=4. Rationalise using a conjugate: (3+√2)(3−√2)=9−2=7.'],
 ['Solving index equations','Express both sides using a common base, including fractional or negative powers. For example, 4^(x−1)=8 gives 2^(2x−2)=2³, hence x=5/2. Check that the bases are valid and non-zero where required.'],
 ['Logarithmic equations and domain','Use log laws to combine or separate terms, then convert to an exponential equation. Always check the original domain: every logarithm argument must be positive and its base must be positive and not equal to 1. For example, log₃(x−1)=2 gives x−1=9 and x=10, which is valid.'],
 ['Change of base and surd rationalisation','For a>0, a≠1 and N>0, log_a N=log_c N/log_c a for any valid base c. To rationalise a denominator containing two unlike surds, multiply numerator and denominator by its conjugate; (√5+√2)(√5−√2)=3.'],
 ['Standard-form calculations','When multiplying numbers in standard form, multiply the coefficients and add the powers of ten; when dividing, divide the coefficients and subtract the powers. Renormalise the coefficient so that 1≤A<10.']
],'Solve log₂ x + log₂ (x − 2) = 3: x(x − 2) = 8, so x² − 2x − 8 = 0 and x = 4 (reject −2).',[
 ['Simplify (x³ × x⁵) ÷ x⁴.',['x⁴','x⁶','x¹²','x²'],0,'3 + 5 − 4 = 4.'],
 ['Evaluate log₃ 27.',['2','3','9','1/3'],1,'3³ = 27.'],
 ['Simplify √75.',['5√3','3√5','25√3','15√5'],0,'√(25×3) = 5√3.'],
 ["If logₐ 81=4 and a is positive, find a.",["3","9","4","2"],0,"a⁴=81=3⁴; since a is positive, a=3."],
 ['Write 0.0000725 in standard form.',['7.25×10⁻⁵','7.25×10⁵','0.725×10⁻⁴','72.5×10⁻⁶'],0,'Move the decimal five places right: exponent −5.'],
 ['Evaluate log₄64.',['3','2','4','16'],0,'4³=64.'],
 ['If 3ˣ=81, choose the equivalent logarithmic statement.',['log₃81=x','log₈₁3=x','logₓ3=81','log₃x=81'],0,'aˣ=N is equivalent to log_a N=x.'],
 ['Simplify 2√3+5√3.',['7√3','7√6','10√3','3√3'],0,'Add coefficients of like surds.'],
 ['Evaluate √2×√8.',['4','4√2','2√2','16'],0,'√16=4.'],
 ['Evaluate (3+√2)(3−√2).',['7','11','9−√2','6'],0,'Difference of squares: 9−2=7.'],
 ['Solve 2^(2x−1)=1/8.',['−1','1','−2','2'],0,'1/8=2⁻³, so 2x−1=−3 and x=−1.'],
 ['Solve 9^(x+1)=27.',['1/2','1','3/2','2'],0,'Write both sides in base 3: 3^(2x+2)=3³, so 2x+2=3 and x=1/2.'],
 ['Evaluate log₂12−log₂3.',['2','3','4','1'],0,'The quotient law gives log₂(12/3)=log₂4=2.'],
 ['Solve log₃(x−1)=2.',['10','8','9','4'],0,'x−1=3²=9, hence x=10; this satisfies x>1.'],
 ['Rationalise 5/(√5+√2).',['5(√5−√2)/3','5(√5+√2)/3','(√5−√2)/3','5√7/3'],0,'Multiply by the conjugate: denominator 5−2=3, giving 5(√5−√2)/3.'],
 ['Simplify (3√8−√18)/√2.',['3','√2','3√2','6'],0,'√8=2√2 and √18=3√2; the numerator is 3√2, and division by √2 gives 3.'],
 ['Evaluate (3×10⁵)(4×10⁻³) in standard form.',['1.2×10³','1.2×10²','12×10³','7×10²'],0,'Multiply coefficients and add exponents: 12×10²=1.2×10³.'],
 ['Solve 16^(x/2)=8.',['3/2','2','1','3'],0,'Write 16=2⁴ and 8=2³: 2^(2x)=2³, so 2x=3 and x=3/2.'],
 ['Solve 27^(x−1)=1/9.',['1/3','−1/3','2/3','1'],0,'Write both sides in base 3: 3^(3x−3)=3⁻², so 3x−3=−2 and x=1/3.'],
 ['Evaluate log_(1/3) 27.',['−3','3','−1/3','1/3'],0,'(1/3)⁻³=27, so log_(1/3)27=−3.'],
 ['Solve log₂x + log₂(x−2)=3.',['4','−2','2','8'],0,'Combine logs: log₂[x(x−2)]=3, so x²−2x=8. The roots are 4 and −2; the domain x>2 leaves x=4.'],
 ['Evaluate log₅125 + log₅(1/25).',['1','5','−1','0'],0,'log₅125=3 and log₅(1/25)=−2; their sum is 1.'],
 ['Simplify √50 + √8 − √18.',['4√2','6√2','10√2','4√5'],0,'√50=5√2, √8=2√2 and √18=3√2; 5√2+2√2−3√2=4√2.'],
 ['Rationalise 3/(2−√3).',['6+3√3','6−3√3','3(2−√3)','2+3√3'],0,'Multiply by (2+√3)/(2+√3); the denominator is 4−3=1, giving 3(2+√3)=6+3√3.'],
 ['Evaluate (2√3)(3√6).',['18√2','6√2','9√2','18√3'],0,'Multiply coefficients and roots: 6√18=6×3√2=18√2.'],
 ['Evaluate (6×10⁷)/(3×10⁻²) in standard form.',['2×10⁹','2×10⁵','2×10⁻⁹','18×10⁹'],0,'Divide coefficients and subtract exponents: (6/3)×10^[7−(−2)]=2×10⁹.'],
 ['Evaluate 81^(3/4).',['27','9','3','243'],0,'The fourth root of 81 is 3; 3³=27.'],
 ['Given log₁₀2=0.3010 and log₁₀7=0.8451, find log₂7 to 3 significant figures.',['2.81','0.356','1.81','2.54'],0,'By change of base, log₂7=log₁₀7/log₁₀2=0.8451/0.3010≈2.807, which is 2.81 to 3 s.f.'],
 ['Evaluate log₄8.',['3/2','2/3','4','2'],0,'Let 4ˣ=8. Since 2^(2x)=2³, x=3/2; therefore log₄8=3/2.']]),

L('Sets and Venn diagrams','Sets and Venn diagrams',[
 ['Types of set and notation','A set is a collection of distinct objects. The empty set ∅ has no elements; the universal set ξ contains everything being discussed. A ⊂ B means A is a subset of B. Sets can be finite or infinite; disjoint sets have no common element. n(A) is the number of elements.'],
 ['Operations','A ∪ B (union): in A or B or both. A ∩ B (intersection): in both. A′ (complement): in ξ but not in A. A \\ B: in A but not in B. A set with n elements has 2ⁿ subsets.'],
 ['Cardinality rule','For two sets: n(A∪B)=n(A)+n(B)−n(A∩B). For three sets: n(A∪B∪C)=n(A)+n(B)+n(C)−n(A∩B)−n(A∩C)−n(B∩C)+n(A∩B∩C). Subtract the three pairwise intersections, then add the triple intersection once because it was subtracted three times but should be counted once. Neither = n(ξ)−n(A∪B∪C).'],
 ['Venn diagrams','Start from the innermost region (the triple or double overlap), fill outwards by subtracting, and check that all regions add up to n(ξ). Only use regions of the diagram to answer “only A”, “A but not B”, etc.'],
 ['Reading a labelled three-set diagram','In this diagram, each circle is a set and each labelled position represents a distinct region. “A and B” includes the central triple-overlap region; “A and B only” excludes C. To calculate a region, subtract the more specific overlaps before filling the outside regions. <svg role="img" aria-label="Three-set Venn diagram with circles A, B and C and labels for the seven inside regions" viewBox="0 0 340 260" style="display:block;width:100%;max-width:340px;height:auto;margin:10px auto;border:1px solid #aaa;border-radius:10px;background:#fff"><circle cx="130" cy="82" r="65" fill="#e5efff" fill-opacity=".7" stroke="#2456a6" stroke-width="2"/><circle cx="210" cy="82" r="65" fill="#e8f6e8" fill-opacity=".7" stroke="#287a3b" stroke-width="2"/><circle cx="170" cy="145" r="65" fill="#fff0d9" fill-opacity=".7" stroke="#a65c00" stroke-width="2"/><g fill="#111" font-size="12" font-family="Arial" text-anchor="middle"><text x="92" y="74">A only</text><text x="248" y="74">B only</text><text x="170" y="185">C only</text><text x="170" y="57">A∩B only</text><text x="129" y="132">A∩C only</text><text x="211" y="132">B∩C only</text><text x="170" y="112" font-weight="bold">A∩B∩C</text><text x="170" y="250" font-size="10">Outside all circles = none of A, B or C</text></g><g fill="#111" font-size="14" font-weight="bold"><text x="90" y="24">A</text><text x="250" y="24">B</text><text x="170" y="220">C</text></g></svg>'],
 ['Two-set region calculations','For two sets, A only=n(A)−n(A∩B), B only=n(B)−n(A∩B), and neither=n(ξ)−n(A∪B). Exactly one of A or B means A only plus B only. For three sets, “A and B only”=n(A∩B)−n(A∩B∩C).']
],'Three-set example: in a group of 40, n(A)=20, n(B)=18, n(C)=15, n(A∩B)=8, n(A∩C)=6, n(B∩C)=5 and n(A∩B∩C)=3. Therefore n(A∪B∪C)=20+18+15−8−6−5+3=37, so 3 belong to none. Only A = 20−8−6+3=9. Fill the centre first, then pair-only regions, then single-only regions.',[
 ['If n(A)=12, n(B)=9 and n(A∩B)=4, find n(A∪B).',['17','21','25','13'],0,'12 + 9 − 4 = 17.'],
 ['How many subsets has {a, b, c, d}?',['8','12','16','4'],2,'2⁴ = 16.'],
 ['ξ = {1,…,8}, A = {2,4,6,8}. List A′.',['{1,3,5,7}','{2,4,6,8}','{1,2,3,4}','{5,6,7,8}'],0,'A′ contains the elements of ξ not in A.'],
 ["In a group of 40, 25 study A, 18 study B and 8 study both. How many study neither?",["5","8","13","15"],0,"n(A∪B)=25+18−8=35; neither=40−35=5."],
 ["If n(ξ)=60 and n(A)=35, find n(A′).",["25","35","60","95"],0,"The complement has 60−35=25 elements."],
 ["In a class of 50, 28 study Biology, 25 study Chemistry and 10 study neither. How many study both?",["13","3","15","18"],0,"n(B∪C)=50−10=40; intersection=28+25−40=13."],
 ['Find n(A∪B∪C) if the set sizes are 20, 18 and 15; pair intersections are 8, 6 and 5; triple intersection is 3.',['37','44','34','40'],0,'20+18+15−8−6−5+3=37.'],
 ['If n(A)=24, n(A∩B)=9, n(A∩C)=7 and n(A∩B∩C)=4, how many elements are in A only?',['12','8','16','20'],0,'Only A=24−9−7+4=12.'],
 ['A class has 40 students and 37 are in at least one of A, B or C. How many are in none?',['3','7','37','40'],0,'Neither=40−37=3.'],
 ['In a group of 50, 28 belong to A, 23 belong to B and 11 belong to both. How many belong to neither set?',['10','11','12','16'],0,'n(A∪B)=28+23−11=40; neither=50−40=10.'],
 ['In a class, 30 study A, 25 study B and 9 study both. How many study exactly one of the two subjects?',['37','46','16','55'],0,'A only=30−9=21 and B only=25−9=16; exactly one=21+16=37.'],
 ['In a group of 50, n(A)=22, n(B)=20, n(C)=18, pair intersections are 8, 7 and 6, and the triple intersection is 3. How many belong to none?',['8','42','11','5'],0,'The union is 22+20+18−8−7−6+3=42; none=50−42=8.'],
 ['If n(A∩B)=10 and n(A∩B∩C)=4, how many elements belong to A and B only?',['6','10','14','4'],0,'The pair intersection includes the triple region, so A and B only=10−4=6.'],
 ['A set contains five distinct elements. How many proper subsets does it have?',['31','32','25','30'],0,'A five-element set has 2⁵=32 subsets including the set itself; proper subsets=32−1=31.'],
 ['A and B are disjoint sets. What is n(A∩B)?',['0','1','n(A)+n(B)','n(A)n(B)'],0,'Disjoint sets have no common elements, so their intersection is the empty set and its cardinality is 0.'],
 ['If A={1,2,3} and B={3,4}, what is A∪(A∩B)?',['{1,2,3}','{3}','{1,2,3,4}','∅'],0,'A∩B={3}; therefore A∪(A∩B)={1,2,3}. This illustrates the absorption law.'],
 ['In a universal set of 60 elements, n(A)=30, n(B)=28, n(C)=25; the pairwise intersections are 12, 10 and 9, and n(A∩B∩C)=4. How many are in none of the sets?',['4','8','6','10'],0,'The union is 30+28+25−12−10−9+4=56; none=60−56=4.'],
 ['If n(C)=25, n(A∩C)=10, n(B∩C)=9 and n(A∩B∩C)=4, how many elements belong to C only?',['10','8','12','14'],0,'C only=n(C)−n(A∩C)−n(B∩C)+n(A∩B∩C)=25−10−9+4=10.']]),

L('Polynomials, factor/remainder theorems and simultaneous equations','Polynomials, factor/remainder theorems and simultaneous equations',[
 ['Operations and factorising','Add or subtract like terms; multiply term by term; divide by long division or by factorising. Common factors first, then difference of two squares a² − b² = (a − b)(a + b), then trinomials such as x² + 5x + 6 = (x + 2)(x + 3). Cubes: a³ − b³ = (a − b)(a² + ab + b²).'],
 ['Remainder and factor theorems','Dividing p(x) by (x − a) leaves remainder p(a). If p(a) = 0 then (x − a) is a factor. To factorise a cubic, test a = ±1, ±2… until p(a) = 0, divide, then factorise the quadratic.'],
 ['Polynomial long division','Arrange terms in descending powers and insert zero coefficients for missing powers. Divide the leading term, multiply the divisor by that term, subtract, bring down the next term and repeat. Example: (x³−2x²−5x+6) ÷ (x−1): first x², subtract x³−x² to get −x²−5x; next −x, subtract −x²+x to get −6x+6; next −6, subtract −6x+6, remainder 0. Quotient = x²−x−6 = (x−3)(x+2).'],
 ['Cubic graphs and roots','A cubic polynomial can have one or three real roots. Its x-intercepts are the roots; the y-intercept is p(0). Make a table of values, plot accurately, and join with a smooth curve. Turning points can be found by differentiation where required; use the graph to estimate roots and stationary points.'],
 ['Synthetic division and missing terms','For division by x−a, synthetic division uses a as the trial root. Write every coefficient in descending order, including 0 for a missing power. Example: divide x³−4x−4 by x−2. Use coefficients 1,0,−4,−4: bring down 1; multiply by 2 and add to get 2; multiply by 2 and add to get 0; multiply by 2 and add to get −4. The quotient is x²+2x and the remainder is −4. Check that p(2)=8−8−4=−4.'],
 ['Cubic factorisation and roots','For p(x)=x³−2x²−5x+6, test integer factors of 6. p(1)=0, so x−1 is a factor. Division gives x²−x−6=(x−3)(x+2). Therefore p(x)=(x−1)(x−3)(x+2), with roots −2, 1 and 3. These are the x-intercepts; p(0)=6 is the y-intercept.'],
 ['Cubic graph shape and sketching','For a cubic with positive leading coefficient, the left end falls and the right end rises; for a negative leading coefficient, the left end rises and the right end falls. To sketch, find the real roots, y-intercept, and (if required) stationary points; make a small value table to locate the curve between intercepts. A cubic may cross the x-axis once or three times. A repeated root touches the axis and turns there rather than crossing.'],
 ['Maximum and minimum turning points','For a differentiable polynomial f(x), stationary points satisfy f′(x)=0. Solve this equation for x, then substitute into f to obtain the coordinates. Use f″(a): if f″(a)<0 there is a local maximum at x=a; if f″(a)>0 there is a local minimum. Example f(x)=x³−3x²−9x+5: f′=3(x−3)(x+1), so x=−1,3. f(−1)=10 and f(3)=−22. Since f″=6x−6, f″(−1)=−12 (local maximum) and f″(3)=12 (local minimum). The turning points of a cubic are local, not global, extrema over all real x.'],
 ['Simultaneous equations','Linear pair: eliminate one variable by adding or subtracting. One linear, one quadratic: make one variable the subject of the linear equation, substitute into the quadratic, solve, then find the second variable for each root.'],
 ['Change of subject','Treat the formula like an equation: collect the target letter, factorise if it appears twice, then divide. For v = u + at, a = (v − u)/t. If the target is in a root, square both sides.'],
 ['Cubic graph visual','Read the plotted curve y=x³−3x. Its intercepts and turning points illustrate how roots, local extrema and graph shape are related. <svg role="img" aria-label="Graph of y equals x cubed minus 3x, showing roots and local maximum and minimum" viewBox="0 0 340 230" style="display:block;width:100%;max-width:340px;height:auto;margin:10px auto;border:1px solid #aaa;border-radius:8px;background:#fff"><g stroke="#ddd" stroke-width="1"><path d="M35 25V205 M80 25V205 M125 25V205 M170 25V205 M215 25V205 M260 25V205 M305 25V205 M35 35H305 M35 80H305 M35 125H305 M35 170H305 M35 215H305"/></g><g stroke="#222" stroke-width="1.6"><path d="M35 125H310 M170 215V20"/></g><g fill="#111" font-size="10"><text x="313" y="128">x</text><text x="176" y="18">y</text><text x="166" y="137">0</text><text x="77" y="138">−1</text><text x="212" y="138">1</text><text x="35" y="138">−2</text><text x="300" y="138">2</text></g><path d="M35 185 C55 174 65 145 80 65 C94 18 112 55 125 125 C140 188 151 205 170 125 C189 45 200 62 215 185 C230 248 270 73 305 65" fill="none" stroke="#2456a6" stroke-width="2.5"/><g fill="#b23b28"><circle cx="80" cy="65" r="3.5"/><circle cx="215" cy="185" r="3.5"/><circle cx="170" cy="125" r="3.5"/></g><g fill="#111" font-size="10"><text x="47" y="51">Local max (−1, 2)</text><text x="219" y="198">Local min (1, −2)</text><text x="180" y="116">y=x³−3x</text></g></svg>'],
 ['Polynomial addition and subtraction','Simplify by collecting like powers. For example, (2x²−3x+4)+(x²+5x−7)=3x²+2x−3. When subtracting a polynomial, change the sign of every term in the second bracket before collecting.'],
 ['Defined and undefined rational expressions','A polynomial quotient is undefined wherever its denominator is zero, even if a common factor can be cancelled. For (x²−9)/(x−3), factor the numerator as (x−3)(x+3), so the expression equals x+3 only for x≠3; at x=3 the original expression is undefined.'],
 ['Reading a cubic graph','The x-intercepts give real roots; the y-intercept is f(0). Turning points show local maximum/minimum values. A graph can cross the x-axis at a simple root and touch it at a repeated root. Use the scale and coordinates carefully; a local maximum is not necessarily a global maximum for a cubic.'],
 ['Worked cubic graph','For f(x)=x³−3x, f(−1)=2 and f(1)=−2. Since f′(x)=3x²−3, stationary points occur at x=−1 and x=1. The graph has a local maximum at (−1,2), a local minimum at (1,−2), and a root at x=0; the other roots are ±√3.']
],'x + y = 5 and x² + y² = 13. y = 5 − x, so x² + 25 − 10x + x² = 13, giving x² − 5x + 6 = 0, so x = 2 or 3, y = 3 or 2.',[
 ['Find the remainder when x³ + 2x − 5 is divided by (x − 1).',['−2','2','0','−5'],0,'p(1) = 1 + 2 − 5 = −2.'],
 ['Factorise x² − 9.',['(x − 3)(x + 3)','(x − 9)(x + 1)','(x − 3)²','(x + 3)²'],0,'Difference of two squares.'],
 ['Make a the subject of v = u + at.',['a = (v − u)/t','a = (v + u)/t','a = t(v − u)','a = v − u − t'],0,'Subtract u, then divide by t.'],
 ["Given p(x)=x³−4x²+x+6, which is a factor?",["x−2","x+2","x−4","x+3"],0,"Substitute the proposed roots. The values at −2, 4 and −3 are −20, 10 and −60 respectively. Only p(2)=8−16+2+6=0, so x−2 divides p(x)."],
 ["Divide x³−2x²−5x+6 by x−1.",["x²−x−6","x²+x−6","x²−2x−5","x²−x+6"],0,"Long division gives quotient x²−x−6 and remainder 0."],
 ["When dividing x³−4x−4 by x−2, what is the remainder?",["−4","0","2","4"],0,"Synthetic division with coefficients 1,0,−4,−4 gives quotient x²+2x and remainder −4; direct substitution gives p(2)=8−8−4=−4."],
 ["For p(x)=x³−2x²−5x+6, which list gives all its roots?",["−2, 1, 3","−1, 2, 3","−2, −1, 3","1, 2, 6"],0,"Factor p(x)=(x−1)(x−3)(x+2), so roots are −2, 1 and 3."],
 ["For f(x)=x³−3x²−9x+5, which are the x-coordinates of its stationary points?",["−1 and 3","−3 and 1","1 and 3","−1 and −3"],0,"f′(x)=3x²−6x−9=3(x−3)(x+1); set f′=0."],
 ["At x=−1 for f(x)=x³−3x²−9x+5, the stationary point is a:",["Local maximum","Local minimum","Point of inflection","Root"],0,"f″(x)=6x−6, so f″(−1)=−12<0: local maximum."],
 ['Simplify (2x²−3x+4)+(x²+5x−7).',['3x²+2x−3','3x²−8x+11','x²+2x−3','3x²+2x+11'],0,'Collect like terms: (2+1)x²+(−3+5)x+(4−7)=3x²+2x−3.'],
 ['Expand (x+2)(x²−x+3).',['x³+x²+x+6','x³−x²+7x+6','x³+x²−x+6','x³+3x²+x+6'],0,'Multiplying gives x³−x²+3x+2x²−2x+6=x³+x²+x+6.'],
 ['Divide 2x³+x²−8x−4 by 2x+1.',['x²−4','2x²−8','x²+4','2x²−4'],0,'Factor the dividend: 2x³+x²−8x−4=(2x+1)(x²−4), so the quotient is x²−4.'],
 ['For (x²−9)/(x−3), which statement is correct?',['It is undefined at x=3','It equals 6 at x=3','It is defined for every real x','It is undefined only at x=−3'],0,'The original denominator is zero at x=3. Cancelling gives x+3 only under the restriction x≠3.'],
 ['Find the remainder when 2x³−3x+1 is divided by x−2.',['11','7','5','−11'],0,'By the remainder theorem, p(2)=2(8)−6+1=11.'],
 ['Factorise x³−6x²+11x−6 completely.',['(x−1)(x−2)(x−3)','(x+1)(x−2)(x−3)','(x−1)(x+2)(x−3)','(x−1)(x−2)(x+3)'],0,'The roots 1, 2 and 3 make the polynomial zero; multiplying the factors gives x³−6x²+11x−6.'],
 ['Factorise x³+2x²−9x−18 by grouping.',['(x+2)(x−3)(x+3)','(x−2)(x−3)(x+3)','(x+2)(x²+9)','(x−2)(x²−9)'],0,'Group as x²(x+2)−9(x+2)=(x+2)(x²−9)=(x+2)(x−3)(x+3).'],
 ['Solve simultaneously y=2x+1 and x²+y²=29, choosing the solution with positive x.',['x=2, y=5','x=−2, y=−3','x=1, y=4','x=3, y=7'],0,'Substitute y=2x+1: 5x²+4x−28=0=(x−2)(5x+14). The positive root is x=2, giving y=5.'],
 ['For f(x)=x³−3x, which is the local maximum point?',['(−1,2)','(1,−2)','(0,0)','(−√3,0)'],0,'f′(x)=3x²−3=0 at x=±1; f(−1)=2 and f″(−1)=−6<0, so (−1,2) is a local maximum.'],
 ['Make a the subject of s=ut+½at².',['a=2(s−ut)/t²','a=(s−ut)/2t²','a=2(s+ut)/t²','a=(s−ut)t²/2'],0,'Subtract ut: s−ut=½at². Multiply by 2 and divide by t² (t≠0).'],
 ['For f(x)=x³−3x, what is the y-coordinate of its local minimum?',['−2','2','0','−3'],0,'f′(x)=3x²−3=0 at x=1 for the local minimum; f(1)=1−3=−2.']]),

L('Variation','Variation',[
 ['Direct and inverse','y ∝ x means y = kx (constant ratio y/x for x ≠ 0). y ∝ 1/x means y = k/x, so xy is constant. y ∝ xⁿ means y = kxⁿ. Find k from one observation or use ratios so that k cancels.'],
 ['Joint and partial','Joint variation uses a product, as in y = kxz. If y varies directly as x and inversely as z, use y = kx/z. Partial variation adds two contributions. For a fixed charge plus a variable charge, use y = a + bx or y = a + bx² as specified. The law y = ax + b/x instead adds direct and inverse terms. Two independent observations determine both constants.'],
 ['Read a variation graph','For x positive, compare the ratios. On y = 2x they all equal 2. On y = 2x + 2 the slope stays the same but y/x changes. The vertical intercept reveals a fixed contribution.<svg viewBox="0 0 310 158" width="100%" role="img" aria-label="Two parallel lines. The solid direct variation graph passes through zero. The dashed graph crosses the vertical axis at two."><g stroke="currentColor" fill="none"><path d="M32 6V134H302 M32 134L152 38" stroke-width="2"/><path d="M32 110L152 14" stroke-width="2" stroke-dasharray="6 4"/></g><g fill="currentColor" font-size="13"><text x="13" y="14">y</text><text x="17" y="114">2</text><text x="17" y="143">0</text><text x="290" y="151">x</text><text x="159" y="18">y = 2x + 2</text><text x="159" y="44">y = 2x</text></g></svg>For inverse variation y = k/x, the graph against x is curved for k ≠ 0. Plotting against 1/x produces a straight line through the origin when extended.'],
 ['Combine changes','For y = kx²/z, suppose x rises 10% and z rises 25%. Divide the new law by the old. The factor for y is 1.1²/1.25 = 0.968. Despite the increase in x, y falls by 3.2%. The comparison uses the old value as the denominator.'],
 ['Worked partial variation','Suppose y=a+bx². When x=1, y=7; when x=2, y=16. Then a+b=7 and a+4b=16. Subtracting gives 3b=9, so b=3 and a=4. The law is y=4+3x². When x=3, y=4+27=31.'],
 ['Percentage increase and decrease','A percentage decrease of p% changes x to (1−p/100)x. If y∝x² and x falls by 10%, y is multiplied by 0.9²=0.81, so y decreases by 19%, not 20%. If y∝1/x² and x falls by 10%, y is multiplied by 1/0.9²≈1.2346, an increase of about 23.46%.'],
 ['Method','1) Write the relation with k. 2) Substitute the first values to find k. 3) Write the full law. 4) Substitute the new value.']
],'y ∝ x² and y = 20 when x = 2, so k = 5. When x = 3, y = 5 × 9 = 45.',[
 ['y varies inversely as x. y = 4 when x = 6. Find y when x = 3.',['8','2','12','24'],0,'xy = 24 so y = 24/3 = 8.'],
 ['y varies as √x and y = 6 when x = 4. Find y when x = 9.',['9','6','12','18'],0,'k = 6/2 = 3; y = 3 × 3 = 9.'],
 ['If y ∝ x², x increases by 10%. y increases by ___.',['21%','20%','10%','11%'],0,'A 10% increase gives a factor 1.10. Square this to get 1.21, meaning a 21% increase.'],
 ["y varies directly as x and inversely as z. If y=12 at x=4,z=2, find y at x=10,z=5.",["12","15","6","24"],0,"The ratio x/z stays at 2, so y is unchanged at 12. Both inputs increased by the same factor."],
 ["y varies as x³ and y=16 when x=2. Find y when x=3.",["54","27","36","24"],0,"Divide by the cube of the original input to get k = 16/8 = 2. Hence the new value is 2 × 27 = 54."],
 ["y varies directly as x² and inversely as z. If y=12 when x=2,z=2, find y when x=3,z=3.",["18","27","12","9"],0,"Divide the squared input by z. Initially x²/z = 2, so k = 12/2 = 6. The new ratio is 9/3 = 3, giving y = 18."],
 ["y=a+bx². If y=7 when x=1 and y=16 when x=2, find y when x=3.",["31","27","34","19"],0,"a+b=7 and a+4b=16, so b=3 and a=4. Hence y=4+3(9)=31."],
 ["If y varies as x² and x decreases by 10%, what is the percentage change in y?",["19% decrease","20% decrease","10% decrease","21% decrease"],0,"New y factor=0.9²=0.81, so y falls by 1−0.81=0.19 or 19%."]]),

L('Inequalities','Inequalities',[
 ['Linear inequalities','Solve like an equation, but when you multiply or divide by a negative number the sign reverses. −2x > 6 gives x < −3. Show the solution on a number line: open circle for < or >, closed circle for ≤ or ≥.'],
 ['Quadratic inequalities','Factorise and find the roots p < q. For (x − p)(x − q) < 0 the solution is between the roots: p < x < q. For (x − p)(x − q) > 0 the solution is outside: x < p or x > q.'],
 ['Graphical solutions','For a system such as y ≥ 2x−1 and y < −x+5, draw y=2x−1 as a solid line (equality included) and y=−x+5 as a dashed line (strict inequality). Plot each boundary using two points: y=2x−1 passes through (0,−1) and (1,1); y=−x+5 passes through (0,5) and (5,0). Test (0,0): it satisfies both inequalities, so shade the half-plane containing the origin for each; the solution is the overlap. The boundaries meet at 2x−1=−x+5, hence x=2 and y=3. The overlap lies between the two lines on the side containing the origin; the dashed boundary is excluded while the solid boundary is included. For ax+by≤c, first draw ax+by=c, then test a point not on the line. If the test point lies on the boundary, choose another point.'],
 ['Integer solutions','List the integers that satisfy all conditions at once. For −2 < x ≤ 3, the integers are −1, 0, 1, 2, 3.']
],'x² − x − 6 ≤ 0 → (x − 3)(x + 2) ≤ 0, so −2 ≤ x ≤ 3.',[
 ['Solve 5 − 2x > 1.',['x < 2','x > 2','x < −2','x > −2'],0,'−2x > −4, dividing by −2 reverses the sign: x < 2.'],
 ['Solve x² − 4 > 0.',['x < −2 or x > 2','−2 < x < 2','x > 2 only','x < 2 only'],0,'Outside the roots −2 and 2.'],
 ['How many integers satisfy −2 < x ≤ 3?',['5','6','4','3'],0,'−1, 0, 1, 2, 3.'],
 ["Solve 3(2x−1)≤9.",["x≤2","x≥2","x<2","x>2"],0,"6x−3≤9 gives x≤2."],
 ["Solve 2−5x>17.",["x<−3","x>−3","x<3","x>3"],0,"−5x>15; divide by −5 and reverse the sign."],
 ["Solve 2x²−5x−3>0.",["x<−1/2 or x>3","−1/2<x<3","x>−1/2","x<3"],0,"2x²−5x−3=(2x+1)(x−3); the upward-opening quadratic is positive outside its roots."],
 ["For y≥2x−1, which boundary line should be drawn?",["A solid line y=2x−1","A dashed line y=2x−1","A vertical line x=2","No boundary line"],0,"The equality is included in ≥, so the boundary is solid."],
 ["The boundaries y=2x−1 and y=−x+5 intersect at which point?",["(2,3)","(3,2)","(0,5)","(2,−1)"],0,"Set 2x−1=−x+5: 3x=6, x=2 and y=3."],
 ["Which point satisfies both y≥2x−1 and y<−x+5?",["(0,0)","(0,6)","(3,3)","(−2,−6)"],0,"At (0,0), 0≥−1 and 0<5; both conditions hold."],
 ["For y<−x+5, which point is on the boundary and therefore not part of the solution?",["(0,5)","(0,0)","(1,3)","(5,−1)"],0,"At (0,5), y=−x+5; strict < excludes points on the boundary."]]),

L('Progression (A.P. and G.P.)','Progression (A.P. and G.P.)',[
 ['Arithmetic progression','Constant difference d. nth term Tₙ = a + (n − 1)d. Sum Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), where l is the last term.'],
 ['Geometric progression','Constant ratio r. nth term Tₙ = arⁿ⁻¹. For r ≠ 1, sum Sₙ = a(rⁿ − 1)/(r − 1) = a(1 − rⁿ)/(1 − r); for r = 1, Sₙ = na.'],
 ['Sum to infinity','When |r| < 1 the terms shrink and S∞ = a/(1 − r). Example: 6 + 3 + 1.5 + … has a = 6, r = 1/2, so S∞ = 12.'],
 ['Finding a, d or r','Use two terms: if T₃ = 10 and T₇ = 22 then 4d = 12, d = 3 and a = 4. For a G.P., divide the terms to find a power of r.'],
 ['Check the gap and sign','For a geometric progression T₅/T₃ = r² when T₃ ≠ 0. If the quotient equals 16, both 4 and −4 are possible. Use the sign condition if supplied. An odd gap fixes the real sign. For an arithmetic progression, T₅ − T₃ = 2d.'],
 ['Recover a term from sums','The running total Sₙ includes all preceding terms. Subtract Sₙ₋₁ to isolate Tₙ. If Sₙ = 2n² + n, the fifth term is 55 − 36 = 19. Check the first term using S₀ = 0.'],
 ['Reason about convergence','For a nonzero first term the geometric series converges exactly when |r| is below one. For 8 − 4 + 2 − 1 + … the partial sums begin 8, 4, 6, 5 and approach 8/(1 + 1/2) = 16/3 from alternating sides. For r = −1 the totals alternate between two fixed values instead. The condition r less than one alone therefore fails.'],
 ['Finite G.P. sum worked method','For a finite G.P., use Sₙ=a(rⁿ−1)/(r−1) when r≠1, or Sₙ=na when r=1. Example: 3+6+12+24+48 has a=3, r=2, n=5; S₅=3(2⁵−1)/(2−1)=93. Always identify a, r and n before substituting.']
],'A.P.: 5, 8, 11, … T₂₀ = 5 + 19 × 3 = 62; S₂₀ = 10 (5 + 62) = 670.',[
 ['Find the 10th term of 2, 5, 8, …',['29','26','32','27'],0,'There are nine equal gaps from term one to term ten. Add 9 × 3 to 2 to get 29.'],
 ['Find the sum to infinity of 9 + 3 + 1 + …',['13.5','12','27','9'],0,'The common ratio 1/3 has magnitude below one. Divide the first term 9 by 1 − 1/3 to get 13.5.'],
 ['The 4th term of a G.P. is 24 and the common ratio is 2. The first term is ___.',['3','4','6','12'],0,'Moving back three gaps divides the fourth term by 2³. Thus a = 24/8 = 3.'],
 ['The sum of the first n terms of an arithmetic progression is 3n²+2n. Find its 10th term.',['59','62','32','92'],0,'Subtract the first nine terms from the first ten. The difference S₁₀ − S₉ = 320 − 261 = 59 is the tenth term.'],
 ['Find the sum of the first 5 terms of 3, 6, 12, …',['93','63','96','48'],0,'Double each term to obtain 3, 6, 12, 24 and 48. Their sum is 93.'],
 ['Find the sum 5+5+5+5.',['20','25','15','10'],0,'Here r=1, so S₄=4×5=20.'],
 ['Find the sum of the first 12 terms of the A.P. 4, 7, 10, …',['246','240','252','264'],0,'a=4, d=3, n=12. Sₙ=n/2[2a+(n−1)d]=6[8+33]=246.'],
 ['An A.P. has first term 8 and common difference −2. Find the sum of its first 6 terms.',['18','12','24','6'],0,'The six terms are 8,6,4,2,0,−2; their sum is 18.']
]),

L('Binary operations','Binary operations',[
 ['What a binary operation is','A binary operation on a set assigns exactly one element of the same set to each ordered pair of elements. Evaluate by substituting: if a * b = 2a + b, then 3 * 4 = 10.'],
 ['Properties','Closed: the result always lies in the set. Commutative: a * b = b * a. Associative: (a * b) * c = a * (b * c). Distributive: a * (b ∘ c) = (a * b) ∘ (a * c).'],
 ['Identity','e is the identity if a * e = e * a = a for every a. Solve for e from a * e = a, for example a * b = a + b − 3: a + e − 3 = a, so e = 3.'],
 ['Inverse','A two-sided inverse satisfies a * a⁻¹ = a⁻¹ * a = e. With e = 3 above: a + x − 3 = 3 gives x = 6 − a. Check the result is in the set.'],
 ['Test a universal claim','A single failure disproves a property. Several successes alone cannot establish it on an infinite set. If a ★ b = a + b − 3, both (a ★ b) ★ c and a ★ (b ★ c) simplify to a + b + c − 6. Associativity follows for every triple. Compare this with a ★ b = a − b, for which 0 works on the right but fails on the left for every nonzero input.'],
 ['Distribute on each side','For two operations ★ and ∘, test a ★ (b ∘ c) against (a ★ b) ∘ (a ★ c). Then test (b ∘ c) ★ a against (b ★ a) ∘ (c ★ a). For ordinary addition and multiplication, 2 + (3 × 4) gives 14 but (2 + 3) × (2 + 4) gives 30. Thus addition fails to distribute over multiplication.'],
 ['Testing the properties','Closure depends on the set: addition is closed on even integers, but subtraction is not closed on positive integers because 2−5=−3. Commutativity: a+b=b+a, but 3−2≠2−3. Associativity: (a+b)+c=a+(b+c), but (8−5)−2=1 while 8−(5−2)=5. Distributivity: multiplication distributes over addition, e.g. 3(4+2)=3×4+3×2=18. State the set before claiming closure.']
],'a * b = a + b + 2. Identity: a + e + 2 = a, e = −2. Inverse of 5: 5 + x + 2 = −2, so x = −9.',[
 ['a * b = a + 2b. Evaluate 3 * 2.',['7','8','10','5'],0,'Weight the second input by two. Thus 3 + 2×2 = 7.'],
 ['a * b = a + b − 1. The identity element is ___.',['1','0','−1','2'],0,'a + e − 1 = a gives e = 1.'],
 ['Is a * b = a − b commutative on the integers?',['No','Yes','Only for positive numbers','Only for zero'],0,'The outputs 3 − 2 = 1 and 2 − 3 = −1 differ. One counterexample disproves commutativity.'],
 ["For a*b=ab+a+b, find 4*3.",["19","17","12","24"],0,"The product contributes 12, then add both inputs to get 12 + 4 + 3 = 19."],
 ["For a*b=a+b+ab, find the identity element.",["0","1","−1","2"],0,"On either side, 0 contributes nothing to the sum or the product. Thus a*0 = 0*a = a."],
 ["On the set of integers, define a*b=a+b+1. The identity element is:",["−1","0","1","2"],0,"a*e=a requires a+e+1=a, hence e=−1; it also satisfies e*a=a."],
 ['On positive integers, define a*b=a−b. Is the operation closed?',['No','Yes','Only when a>b','Only when a=b'],0,'2*5=−3, which is not a positive integer.'],
 ['Which operation is associative on integers?',['a+b','a−b','a÷b','a^b'],0,'Addition satisfies (a+b)+c=a+(b+c) for all integers. Subtraction fails for (8,5,2), and division is undefined for zero divisors.'],
 ['Which statement demonstrates distributivity?',['3(4+2)=3×4+3×2','3−2=2−3','(8−5)−2=8−(5−2)','3+2=3×2'],0,'Multiplying each summand by 3 gives 12 + 6 = 18, the same result as 3 × 6.']]),

L('Matrices and determinants','Matrices and determinants',[
 ['Order and operations','A matrix with m rows and n columns has order m × n. Add or subtract matrices of the same order entry by entry. Multiply by a scalar entry by entry.'],
 ['Matrix multiplication','AB exists only if columns of A = rows of B. Entry (i, j) = row i of A × column j of B. Generally AB ≠ BA. Example: [[1,2],[3,4]] × [[0,1],[1,0]] = [[2,1],[4,3]].'],
 ['Determinant','For [[a,b],[c,d]], |A| = ad − bc. For a 3 × 3 matrix expand along the first row: a(ei − fh) − b(di − fg) + c(dh − eg). Worked example: det[[1,2,3],[0,1,4],[5,6,0]] = 1(1×0−4×6) − 2(0×0−4×5) + 3(0×6−1×5) = −24 + 40 − 15 = 1. A non-zero determinant means the matrix is non-singular and has an inverse; determinant zero means singular and no inverse.'],
 ['Three-by-three operations','Addition and subtraction are entry-by-entry for matrices of equal order. For multiplication, take row-by-column products; the number of columns in the first matrix must equal the number of rows in the second. Example: [[1,0,2],[0,1,1],[2,1,0]] × [[1],[2],[3]] = [[7],[5],[4]], a 3×1 matrix. For addition, [[1,2,0],[0,1,3],[2,0,1]] + [[2,0,1],[1,2,0],[0,1,2]] = [[3,2,1],[1,3,3],[2,1,3]].'],
 ['Scale, subtract and solve','For A = [[2,1],[0,3]], 2A − I = [[3,2],[0,5]]. Scale every entry, then subtract 1 from each diagonal entry. Dividing a matrix by a nonzero scalar means multiplying by its reciprocal. Matrix division requires an equation specifying the side. With invertible A, AX = B gives X = A⁻¹B, but XA = B gives X = BA⁻¹. For AX = [[7],[9]], solve the lower row first. The second value is 3 and the first is (7 − 3)/2 = 2. Check by substitution.'],
 ['Follow one entry','<svg width="100%" viewBox="0 0 304 110" role="img" aria-label="The first row 1 and 2 multiplied by the second column 4 and 6 gives the top right entry 16"><g fill="currentColor" font-size="15"><text x="17" y="32">1</text><text x="53" y="32">2</text><text x="17" y="59">3</text><text x="53" y="59">4</text><text x="84" y="46">×</text><text x="119" y="32">3</text><text x="155" y="32">4</text><text x="119" y="59">5</text><text x="155" y="59">6</text><text x="186" y="46">=</text><text x="222" y="32">13</text><text x="266" y="32">16</text><text x="222" y="59">29</text><text x="266" y="59">36</text><text x="78" y="94">1 × 4 + 2 × 6 = 16</text></g><g stroke="currentColor" fill="none" stroke-width="2"><rect x="7" y="15" width="65" height="23" rx="5"/><rect x="145" y="11" width="28" height="56" rx="5"/><rect x="259" y="15" width="32" height="23" rx="5"/></g></svg>The outlined row and column meet at position (1,2). Pair corresponding factors and add their products.'],
 ['Inverse of a 2 × 2','A⁻¹ = (1/|A|) [[d, −b], [−c, a]]. Swap a and d, change the signs of b and c, divide by the determinant. Check: A A⁻¹ = I.']
],'A = [[3,1],[5,2]]: |A| = 6 − 5 = 1, so A⁻¹ = [[2,−1],[−5,3]].',[
 ['Find the determinant of [[4,3],[2,5]].',['14','26','−14','7'],0,'The main diagonal gives 4×5 = 20. Subtract 3×2 = 6 to obtain 14.'],
 ['Find x if [[x,2],[3,4]] is singular.',['1.5','3','2','0.75'],0,'Singular means determinant zero. Solve 4x − 6 = 0 to obtain x = 6/4 = 1.5.'],
 ['If A is 2 × 3 and B is 3 × 1, the order of AB is ___.',['2 × 1','3 × 3','2 × 3','1 × 2'],0,'The inner dimensions agree at three. Two rows of A each multiply the single column of B, giving a 2 × 1 column.'],
 ["Find the determinant of [[2,1],[5,3]].",["1","6","11","−1"],0,"Subtract the other diagonal product from the main one. Here 2×3 − 1×5 = 1."],
 ["Find det[[1,2,0],[3,1,4],[2,0,1]].",["11","1","−9","5"],0,"Expand along row one: 1(1−0)−2(3−8)+0=11."],
 ["Multiply [[1,0,2],[0,1,1],[2,1,0]] by [[1],[2],[3]].",["[[7],[5],[4]]","[[3],[3],[3]]","[[7],[4],[5]]","[[1],[2],[3]]"],0,"Take each row dot the column: 7, 5 and 4."],
 ["Find the determinant of [[1,2,3],[0,1,4],[5,6,0]].",["1","−1","11","0"],0,"Expand along row one: 1(−24)−2(−20)+3(−5)=−24+40−15=1."],
 ["Add [[1,2,0],[0,1,3],[2,0,1]] and [[2,0,1],[1,2,0],[0,1,2]].",["[[3,2,1],[1,3,3],[2,1,3]]","[[3,2,1],[1,1,3],[2,1,2]]","[[2,2,1],[1,3,3],[2,0,3]]","[[3,0,1],[1,3,0],[2,1,3]]"],0,"Add corresponding entries: rows are (3,2,1), (1,3,3), and (2,1,3)."],
 ["A 3×3 matrix has determinant zero. Which statement is true?",["It is singular and has no inverse.","It must be the identity matrix.","It is necessarily a zero matrix.","It must have three equal rows."],0,"A square matrix is invertible exactly when its determinant is non-zero."],
 ["If A is 2×3 and B is 3×2, what is the order of AB?",["2×2","3×3","2×3","3×2"],0,"The inner dimensions (3 and 3) match; the product has the outer dimensions 2×2."]]),

L('Euclidean geometry and construction','Euclidean geometry and construction',[
 ['Angles and lines','Angles on a straight line add to 180°; around a point 360°; vertically opposite angles are equal; with parallel lines, corresponding and alternate angles are equal and co-interior angles add to 180°.'],
 ['Polygons','Angles of a triangle sum to 180°; exterior angle = sum of the two opposite interior angles. Interior angles of an n-sided polygon sum to (n − 2) × 180°. Exterior angles of any polygon sum to 360°, so each exterior angle of a regular polygon is 360°/n.'],
 ['Circle theorems','Angle at the centre is twice the angle at the circumference on the same arc. Angles in the same segment are equal. Angle in a semicircle is 90°. Opposite angles of a cyclic quadrilateral add to 180°. A tangent is perpendicular to the radius at the point of contact.'],
 ['Quadrilaterals and their properties','A parallelogram has opposite sides parallel and equal, opposite angles equal, and diagonals that bisect each other. A rectangle is a parallelogram with four right angles; its diagonals are equal and bisect each other. A rhombus has four equal sides; its diagonals bisect at right angles and bisect opposite angles. A square has the properties of both a rectangle and a rhombus. A kite has two pairs of adjacent equal sides; one diagonal bisects the other at right angles and bisects a pair of opposite angles. A (one-pair) trapezium has one pair of parallel opposite sides; in an isosceles trapezium the non-parallel sides and diagonals are equal, and base angles are equal.'],
 ['Construction: perpendicular bisector','To construct the perpendicular bisector of AB: open the compass to more than half AB. With centre A draw arcs above and below AB. With the same radius and centre B, draw arcs to intersect the first pair. Join the two arc-intersection points. This line crosses AB at its midpoint at 90° and is the locus of points equidistant from A and B.'],
 ['Construction: angle bisector and perpendicular','To bisect angle ABC, draw an arc centred at B cutting both arms at P and Q. With equal compass radius, draw arcs from P and Q to meet at R inside the angle. Join B to R. For a perpendicular from a point on a line, mark equal points on either side and use intersecting equal-radius arcs to locate the perpendicular direction. For a perpendicular from an external point, draw an arc centred at the point to cut the line, then construct the perpendicular bisector of the chord between the two cut points; it passes through the external point.'],
 ['Constructing standard angles','Construct 60° by drawing an equilateral-triangle arc from the initial ray; bisect it for 30°. Construct 90° using a perpendicular; bisect for 45°. To obtain 75°, construct 60° and 90° on the same side of the initial ray and bisect the 30° angle between them. A 120° angle is two successive 60° steps. Use a ruler and compass, keep construction arcs visible, and label the final angle.'],
 ['Intersecting chords and constructions','Intersecting chords: AX × XB = CX × XD. Use the chord theorem only when two chords intersect inside the same circle; identify the two segment products carefully.']
],'Construction example: To construct the perpendicular bisector of a 8 cm segment AB, set the compass radius greater than 4 cm (for example 5 cm). Draw arcs from A and B above and below the segment using the same radius; join the two intersections. The resulting line meets AB at 4 cm from each endpoint and at 90°. For a regular polygon with exterior angle 20°, n = 360/20 = 18 sides; each interior angle is 160°.',[
 ['Each interior angle of a regular hexagon is ___.',['120°','108°','135°','140°'],0,'(6 − 2) × 180 / 6.'],
 ['An angle at the centre is 80°. The angle at the circumference on the same arc is ___.',['40°','80°','160°','20°'],0,'Half the angle at the centre.'],
 ['Opposite angles of a cyclic quadrilateral: one is 72°. The other is ___.',['108°','72°','18°','118°'],0,'They add up to 180°.'],
 ["The exterior angle of a regular polygon is 24°. How many sides has it?",["15","12","18","10"],0,"Number of sides=360°/24°=15."],
 ["Which property distinguishes a rhombus from a general rectangle?",["All four sides are equal","All four angles are right angles","Its diagonals are always equal","It has exactly one pair of parallel sides"],0,"A rhombus has four equal sides; a general rectangle need not."],
 ["The diagonals of a parallelogram:",["Bisect each other","Are always equal","Meet at 90° in every case","Never intersect"],0,"Each diagonal cuts the other into two equal parts."],
 ["To construct the perpendicular bisector of a segment, the compass radius must be:",["Greater than half the segment length","Exactly the segment length","Less than half the segment length","Zero"],0,"A radius greater than half the segment makes the arcs from the two endpoints intersect on both sides."],
 ["An angle of 60° and an angle of 90° are constructed from the same initial ray. Bisecting the angle between their terminal arms gives:",["75°","30°","45°","105°"],0,"The difference is 30°; its bisector is 15° from each, giving 75° from the initial ray."],
 ["In an isosceles trapezium, which pair is necessarily equal?",["The non-parallel sides and the diagonals","All four sides","The two parallel sides","The diagonals are perpendicular"],0,"An isosceles trapezium has equal legs and equal diagonals."]]),

L('Mensuration','Mensuration',[
 ['Plane figures','Rectangle lw; triangle ½bh; parallelogram bh; trapezium ½(a + b)h; circle πr², circumference 2πr; use π = 22/7 or 3.14 as the question says.'],
 ['Arcs, chords and sectors','Arc = θ/360 × 2πr. Sector area = θ/360 × πr². Chord length = 2r sin(θ/2). Segment area = sector area − triangle area.'],
 ['Solids','Cuboid lwh; cylinder πr²h, curved surface 2πrh; cone ⅓πr²h, curved surface πrl where l = √(r² + h²); sphere 4/3 πr³, surface 4πr²; prism = base area × length; pyramid ⅓ × base × perpendicular height. For a square pyramid, total surface area is base area plus four triangular faces; distinguish slant height from perpendicular height.'],
 ['Composite solids and exposed surface area','Split a composite solid into familiar shapes and add their volumes, subtracting any hollow or removed part. For surface area, count only exposed outer faces; do not count joined internal faces. A cylinder with a hemisphere on top has volume πr²h + 2πr³/3. Its exposed area, when the cylinder bottom is also exposed, is 2πrh + 2πr² + πr² = 2πrh + 3πr²: curved cylinder + curved hemisphere + bottom circle. The circular join is internal and is not counted. For a hollow solid, subtract the inner volume; include inner curved surfaces only when calculating the material surface actually exposed.'],
 ['Worked composite-solid example','A cylinder of radius 3 cm and height 10 cm has a hemisphere of radius 3 cm fixed on top. Volume = π(3²)(10) + 2π(3³)/3 = 90π + 18π = 108π cm³. Exposed surface area = cylinder curved area 2π(3)(10) + hemisphere curved area 2π(3²) + bottom circle π(3²) = 60π + 18π + 9π = 87π cm². Do not count the joined circular face.'],
 ['Earth as a sphere','A great circle is a circle whose plane passes through Earth’s centre; it has the greatest possible circumference. Every meridian (longitude) is a semicircle of a great circle. The equator is a great circle, but other parallels of latitude are smaller circles. If the central angle is θ degrees and Earth’s radius is R, meridian/great-circle arc distance s = θ/360 × 2πR. At latitude α, a parallel has radius R cos α, so distance between two meridians separated by θ = θ/360 × 2πR cos α.'],
 ['Worked Earth-distance example','Take Earth’s radius as 6,400 km. Along a meridian, 45° of latitude gives s = 45/360 × 2π(6,400) = 1,600π km ≈ 5,026.5 km. Along latitude 60°, a longitude difference of 30° gives s = 30/360 × 2π(6,400) × cos60° = 533⅓π km ≈ 1,675.5 km. The latitude distance is shorter because the parallel radius is R cos60° = R/2. Use the radius and π value supplied in an examination question.']
],'Cone r = 7, h = 24: l = 25; curved surface = (22/7) × 7 × 25 = 550 cm². A square pyramid with base side 6 cm and perpendicular height 4 cm has volume = 1/3 × 36 × 4 = 48 cm³. If its slant height is 5 cm, total surface area = 36 + 4(1/2 × 6 × 5) = 96 cm². A cylinder of radius 3 cm and height 10 cm with a hemisphere on top has volume = 90π + 18π = 108π cm³. Its exposed surface area, including the cylinder’s bottom but excluding the joined circular face, is 60π + 18π + 9π = 87π cm². For Earth with R = 6,400 km, a 45° meridian arc is 1,600π km ≈ 5,026.5 km; at latitude 60°, a 30° longitude difference is 533⅓π km ≈ 1,675.5 km.',[
 ['Area of a circle of radius 14 cm (π = 22/7).',['616 cm²','88 cm²','196 cm²','308 cm²'],0,'22/7 × 196.'],
 ['Arc length for θ = 90°, r = 14 cm (π = 22/7).',['22 cm','44 cm','11 cm','88 cm'],0,'¼ × 88.'],
 ['Volume of a cylinder r = 7 cm, h = 10 cm (π = 22/7).',['1,540 cm³','154 cm³','440 cm³','3,080 cm³'],0,'22/7 × 49 × 10.'],
 ["A sector of radius 7 cm subtends 90° at the centre. Find its area (π=22/7).",["38.5 cm²","77 cm²","154 cm²","19.25 cm²"],0,"Area=(90/360)πr²=¼×22/7×49=38.5 cm²."],
 ["A square-based pyramid has base side 6 cm and perpendicular height 4 cm. Find its volume.",["48 cm³","72 cm³","24 cm³","144 cm³"],0,"V=1/3×36×4=48 cm³."],
 ['A cylinder of radius 3 cm and height 10 cm has a hemisphere of radius 3 cm on top. Find its exposed surface area, including the bottom (π retained).',['87π cm²','78π cm²','69π cm²','96π cm²'],0,'Exposed area = 2πrh + 2πr² + πr² = 60π + 18π + 9π = 87π cm²; the joined face is internal.'],
 ['Earth has radius 6,400 km. Find the distance along a meridian for a 45° change in latitude.',['1,600π km','3,200π km','800π km','6,400π km'],0,'s=45/360×2π×6,400=1,600π km.'],
 ['At latitude 60°, two places differ by 30° longitude. If Earth’s radius is 6,400 km, find the distance along the parallel (π retained).',['(1600π/3) km','1,600π km','800π km','(3200π/3) km'],0,'s=30/360×2π×6,400×cos60°=1600π/3 km.'],
 ['Which circle on Earth is a great circle?',['The equator','The parallel at 60° N','The parallel at 30° S','Any small circle of latitude'],0,'The equator’s plane passes through Earth’s centre; other parallels do not.']]),

L('Loci','Loci',[
 ['What a locus is','A locus is the set of all points satisfying a rule. It may be a curve, a region, separate points or even the empty set. Test each condition before joining points.'],
 ['Standard loci','Fixed distance from a point: a circle. Fixed distance from a line: two parallel lines (and semicircular ends for a segment). Equidistant from two points: the perpendicular bisector. Equidistant from two intersecting lines: both angle bisectors. Inside one angle use only its internal bisector.'],
 ['Combining conditions','Draw each condition, then shade the region where all are true. “Within 3 cm of A and closer to A than to B” is the inside of a circle on A’s side of the perpendicular bisector.'],
 ['Constructions you need','Perpendicular bisector (equal arcs from both ends), angle bisector (arc cuts both arms, then equal arcs), perpendicular from a point, and a parallel line at a given distance.']
],'Points 3 cm from a straight wall form a line parallel to the wall, 3 cm away (on each side if both are allowed).',[
 ['The locus of points equidistant from two fixed points is ___.',['the perpendicular bisector of the line joining them','a circle','an angle bisector','a parallel line'],0,'Every point on it is equally far from both.'],
 ['The locus of points 4 cm from a fixed point O is ___.',['a circle of radius 4 cm','a line 4 cm long','a square','two lines'],0,'Every point must be exactly 4 cm from O. A compass centred at O traces the complete circle. Interior points are too close.'],
 ['Points equidistant from two intersecting lines lie on ___.',['their angle bisectors','a circle','a parallel','the lines themselves'],0,'The two angle bisectors each give equal perpendicular distances. Restricting the point to one interior angle would select just one ray.'],
 ["The locus of points at most 5 cm from O is ___.",["the closed circular region of radius 5 cm centred at O","the circumference only","a straight line","the perpendicular bisector"],0,"A distance not exceeding 5 cm includes the disk."],
 ["The locus of points exactly 3 cm from a long straight line consists of ___.",["two parallel lines, each 3 cm from the given line","one circle","the perpendicular bisector of the line","the given line only"],0,"At a fixed perpendicular distance from a straight line, the locus is a parallel line on each side."],
 ["The locus of points equidistant from two fixed points A and B is the:",["perpendicular bisector of AB","angle bisector of A","circle with centre A","line parallel to AB"],0,"Every point on the perpendicular bisector has equal distances to A and B."]]),

L('Coordinate geometry','Coordinate geometry',[
 ['Midpoint, distance, gradient','Midpoint of (x₁, y₁) and (x₂, y₂): ((x₁ + x₂)/2, (y₁ + y₂)/2). Distance = √((x₂ − x₁)² + (y₂ − y₁)²). Gradient m = (y₂ − y₁)/(x₂ − x₁).'],
 ['Equations of a line','Slope-intercept y = mx + c; point-slope y − y₁ = m(x − x₁); two-point (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁); general ax + by + c = 0.'],
 ['Parallel and perpendicular','Parallel lines have equal gradients. Perpendicular lines have gradients with product −1: m₂ = −1/m₁.'],
 ['Method for typical questions','Find the gradient, then use the point-slope form, then tidy. To find where lines meet, solve their equations simultaneously. To find an intercept, set x = 0 or y = 0.'],
 ['Section formula and collinearity','A point P dividing A(x₁,y₁) and B(x₂,y₂) internally in the ratio AP:PB=m:n has coordinates ((nx₁+mx₂)/(m+n),(ny₁+my₂)/(m+n)). The midpoint is the special case m=n. Three points are collinear if the gradients between pairs are equal (or the triangle area is zero). Example: A(1,2), B(7,8), ratio 1:2 gives P=(3,4).'],
 ['Area of a coordinate triangle','For A(x₁,y₁), B(x₂,y₂), C(x₃,y₃), area = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|. If the result is zero, the points are collinear. Example A(0,0), B(4,0), C(1,3): area=6 square units.']
],'Line through (1, 2) and (3, 8): m = 3, y − 2 = 3(x − 1), so y = 3x − 1.',[
 ['Gradient of the line through (2, 1) and (6, 9).',['2','4','1/2','8'],0,'8/4.'],
 ['Distance between (0, 0) and (6, 8).',['10','14','7','2'],0,'√(36 + 64).'],
 ['A line has gradient 2/3. The gradient of a perpendicular line is ___.',['−3/2','3/2','−2/3','2/3'],0,'Negative reciprocal.'],
 ["Find the line with gradient −2 through (2,3).",["y=−2x+7","y=2x−1","y=−2x−7","y=2x+7"],0,"y−3=−2(x−2), hence y=−2x+7."],
 ["Find the midpoint of (−2,4) and (6,2).",["(2,3)","(4,6)","(−4,2)","(2,2)"],0,"((−2+6)/2,(4+2)/2)=(2,3)."],
 ["Find the equation of the line with gradient 3 passing through (2,−1).",["y=3x−7","y=3x+7","y=−3x+5","y=x−3"],0,"Using y−y₁=m(x−x₁): y+1=3(x−2), so y=3x−7."],
 ["A point P divides A(1,2) and B(7,8) internally in the ratio AP:PB=1:2. Find P.",["(3,4)","(5,6)","(4,5)","(2,3)"],0,"Section formula gives ((2×1+1×7)/3,(2×2+1×8)/3)=(3,4)."],
 ["Find the area of the triangle with vertices (0,0), (4,0) and (1,3).",["6 square units","12 square units","9 square units","3 square units"],0,"The base is 4 and the perpendicular height is 3; area=½×4×3=6."],
 ["Which condition shows that three distinct points are collinear?",["The area of the triangle they form is zero","Their x-coordinates must all be equal","Their distances from the origin are equal","Their y-coordinates must all be positive"],0,"Collinear points form no triangle with positive area; the determinant/area expression is zero."],
 ["Find the point that divides A(2,1) and B(8,7) internally in the ratio 1:2.",["(4,3)","(6,5)","(5,4)","(3,2)"],0,"P=((2×2+1×8)/3,(2×1+1×7)/3)=(4,3)."]]),

L('Trigonometry','Trigonometry',[
 ['Ratios','In a right-angled triangle sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent (SOH CAH TOA). Exact values: sin 30° = ½, cos 60° = ½, sin 45° = cos 45° = 1/√2, tan 45° = 1, sin 60° = cos 30° = √3/2, tan 60° = √3, tan 30° = 1/√3.'],
 ['Elevation, depression and bearings','The angle of elevation is measured up from the horizontal; depression down from the horizontal. Bearings are measured clockwise from north using three digits, such as 045° or 225°.'],
 ['Sine and cosine rules','For triangle ABC, sides a,b,c are opposite angles A,B,C. Sine rule: a/sin A = b/sin B = c/sin C. Cosine rule: a²=b²+c²−2bc cos A (and cyclic forms). Area = ½ ab sin C when C is the included angle between sides a and b. Use sine rule when an opposite side-angle pair is known; use cosine rule for SAS or SSS. With SSA data, the sine rule can produce two possible angles; test the supplementary angle against the triangle angle sum before accepting it.'],
 ['Worked sine-rule example','In triangle ABC, A=30°, B=45° and side a=8 cm. Find b. By the sine rule, b/sin45°=8/sin30°. Therefore b=8×(√2/2)/(1/2)=8√2 cm (about 11.31 cm). The side opposite the larger angle is longer, a useful reasonableness check.'],
 ['Worked cosine-rule examples','Two sides are 7 cm and 8 cm with included angle 60°. The opposite side c satisfies c²=7²+8²−2(7)(8)cos60°=49+64−56=57, so c=√57 cm. For three sides 5, 6 and 7, the angle C opposite side 7 satisfies cos C=(5²+6²−7²)/(2×5×6)=0.2, so C≈78.46°.'],
 ['Angles beyond 90°','Use the quadrant: sin is positive in the 1st and 2nd quadrants, cos in the 1st and 4th, tan in the 1st and 3rd (ASTC). sin(180° − θ) = sin θ; cos(180° − θ) = −cos θ; sin(−θ) = −sin θ. For 0°≤θ≤360°, use the reference angle and the sign in its quadrant.'],
 ['Sine and cosine graphs','For y=sin x and y=cos x, period 360 degrees, range −1 to 1 and amplitude 1. Sine points: (0,0), (90,1), (180,0), (270,−1), (360,0). Cosine points: (0,1), (90,0), (180,−1), (270,0), (360,1). For y=a sin(bx)+d or y=a cos(bx)+d, amplitude=|a|, period=360°/|b|, midline y=d and range d−|a| to d+|a|. A negative a reflects the graph in its midline.'],
 ['Elevation, depression and bearings: calculation method','Draw a labelled right triangle and mark the horizontal before selecting a ratio. Angle of elevation/depression is measured from the horizontal, not the vertical. Bearings are measured clockwise from north and written with three digits. Reverse bearings differ by 180° (modulo 360°).'],
 ['Special angles and non-right triangles','Know exact values for 0, 30, 45, 60 and 90 degrees. Derive 75°=45°+30°: sin75°=(√6+√2)/4 and cos75°=(√6−√2)/4; tan75°=2+√3. Then sin105°=sin75°, cos105°=−cos75°; sin135°=√2/2, cos135°=−√2/2 and tan135°=−1. For any non-right triangle, label each side opposite its angle, check A+B+C=180°, choose the appropriate rule, and verify the result is geometrically possible.'],
 ['Core identities and trigonometric equations','For every angle where the expressions are defined, sin²θ+cos²θ=1 and tanθ=sinθ/cosθ. Hence 1+tan²θ=sec²θ where sec is defined. To solve a simple equation in a stated interval, first find the reference angle, then list every angle in the interval with the required sign. Example: sin θ=½ for 0°≤θ≤360° gives θ=30° or 150°. Check endpoints and the interval; do not stop after the first solution.']
],'A tower casts a 30 m shadow when the elevation of the sun is 60°. Height = 30 tan 60° = 30√3 m. A ship sails 12 km east then 5 km north: displacement = √(12²+5²)=13 km; bearing = tan⁻¹(12/5)=67.38°, written 067° to the nearest degree. For y=2sin(3x) in degrees, amplitude=2 and period=120°.',[
 ['Find the value of cos 120°.',['−1/2','1/2','√3/2','−√3/2'],0,'cos(180° − 60°) = −cos 60°.'],
 ['In a right triangle, opposite = 5 and hypotenuse = 13. Find sin θ.',['5/13','12/13','5/12','13/5'],0,'Opposite over hypotenuse.'],
 ['Area of a triangle with sides 8 and 10 and included angle 30°.',['20','40','80','10'],0,'½ × 8 × 10 × ½.'],
 ["In a triangle, two sides are 5 cm and 7 cm and the included angle is 60°. Find the area.",["35√3/4 cm²","35/2 cm²","35√3/2 cm²","12 cm²"],0,"Area=½ab sin C=½×5×7×√3/2=35√3/4 cm²."],
 ["What is the period of y=sin 2x when x is measured in degrees?",["180°","360°","90°","720°"],0,"Period=360°/2=180°."],
 ['In triangle ABC, A=30°, B=45° and a=8 cm. Find b.',['8√2 cm','4√2 cm','16√2 cm','8 cm'],0,'b/sin45°=8/sin30°, so b=8√2 cm.'],
 ['Two sides of a triangle are 7 cm and 8 cm with included angle 60°. Find the opposite side.',['√57 cm','√113 cm','√169 cm','15 cm'],0,'c²=49+64−112×0.5=57, so c=√57 cm.'],
 ['A triangle has sides 5 cm, 6 cm and 7 cm. Find the angle opposite the 7 cm side (nearest degree).',['78°','60°','90°','102°'],0,'cos C=(25+36−49)/(2×5×6)=0.2; C≈78.46°, so 78°.'],
 ['A ship travels 12 km east and then 5 km north. What is its bearing from the starting point, to the nearest degree?',['067°','023°','113°','247°'],0,'Bearing is clockwise from north: tan θ=12/5, so θ≈67.38°, written 067°.'],
 ['For y=2sin(3x), with x in degrees, what are the amplitude and period?',['2 and 120°','3 and 180°','2 and 360°','1 and 120°'],0,'Amplitude=|2|=2; period=360°/3=120°.'],
 ['A vertical tower is observed from a point 20 m away at an angle of elevation 30°. Find its height.',['20/√3 m','20√3 m','10√3 m','40 m'],0,'tan30°=h/20, hence h=20/√3 m.'],
 ["If sin θ=3/5 and θ is acute, find cos θ.",["4/5","3/4","5/4","−4/5"],0,"sin²θ+cos²θ=1; cosθ=√(1−9/25)=4/5 because θ is acute."],
 ["Solve sin θ=1/2 for 0°≤θ≤360°.",["30° and 150°","30° only","210° and 330°","60° and 120°"],0,"Sine is positive in quadrants I and II; the reference angle is 30°."],
 ["If tan θ=3/4 and θ is acute, what is sin θ?",["3/5","4/5","3/4","5/3"],0,"Use a 3-4-5 right triangle: opposite=3, adjacent=4, hypotenuse=5."],
 ["Which identity is equivalent to 1+tan²θ=sec²θ?",["sin²θ+cos²θ=1","1+sin²θ=cos²θ","tan θ=cos θ/sin θ","sin θ+cos θ=1"],0,"It follows by dividing sin²θ+cos²θ=1 by cos²θ, where cosθ≠0."]]),

L('Differentiation','Differentiation',[
 ['The idea','The derivative dy/dx is the gradient of the curve and the rate of change of y with respect to x. It comes from the limit of (f(x + h) − f(x))/h as h → 0.'],
 ['Rules','d/dx (axⁿ) = naxⁿ⁻¹; the derivative of a constant is 0; differentiate sums term by term. d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (tan x) = sec² x. Chain rule: d/dx (ax + b)ⁿ = na(ax + b)ⁿ⁻¹. Product and quotient rules are also used.'],
 ['Gradients and tangents','The gradient at x = a is f′(a). The tangent at (a, f(a)) is y − f(a) = f′(a)(x − a). The normal has gradient −1/f′(a).'],
 ['Limits','A limit describes the value approached, not necessarily the value at the point. For a removable 0/0 form, factorise and cancel a common factor before substituting. Example: (x²−4)/(x−2)=(x+2) for x≠2, so the limit as x→2 is 4. If a difference of roots appears, multiply by the conjugate: (√(x+1)−1)/x × (√(x+1)+1)/(√(x+1)+1)=1/(√(x+1)+1), so the limit as x→0 is 1/2.'],
 ['Trigonometric differentiation','Angles are measured in radians in these derivative rules: d(sin x)/dx=cos x; d(cos x)/dx=−sin x; d(tan x)/dx=sec²x. Apply the chain rule to an inner function: d[sin(g(x))]/dx=g′(x)cos(g(x)); d[tan(g(x))]/dx=g′(x)sec²(g(x)).'],
 ['Limit and derivative connection','The derivative at x=a is f′(a)=lim(h→0)[f(a+h)−f(a)]/h, when the limit exists. This is the gradient of the tangent and the instantaneous rate of change.']
],'For y=3x⁴−2x²+5, dy/dx=12x³−4x. At x=1 the gradient is 8. For y=sin(3x)+2cos x, dy/dx=3cos(3x)−2sin x.',[
 ['Differentiate y = 4x³ − 5x.',['12x² − 5','12x² − 5x','4x² − 5','12x³ − 5'],0,'Power rule.'],
 ['Differentiate y = (3x − 1)².',['6(3x − 1)','2(3x − 1)','3(3x − 1)²','6x − 1'],0,'Chain rule: 2 × 3 × (3x − 1).'],
 ['Find the limit of (x² − 9)/(x − 3) as x → 3.',['6','0','3','9'],0,'Factorise to (x−3)(x+3), cancel x−3, then substitute x=3.'],
 ["Differentiate y=3x⁴−2x²+5 with respect to x.",["12x³−4x","12x³−2x","3x³−4x","12x⁴−4x"],0,"Apply the power rule term by term; the constant differentiates to zero."],
 ["Differentiate y=sin(3x)+2cos x.",["3cos(3x)−2sin x","cos(3x)−2sin x","3cos(3x)+2sin x","3sin(3x)−2cos x"],0,"Use the chain rule on sin(3x), and d(cos x)/dx=−sin x."],
 ["Differentiate y=tan(2x).",["2sec²(2x)","sec²(2x)","2tan(2x)","−2sec²(2x)"],0,"Chain rule: derivative of 2x is 2, multiplied by sec²(2x)."],
 ["Evaluate lim(x→0) [√(x+1)−1]/x.",["1/2","1","0","2"],0,"Multiply by the conjugate to obtain 1/(√(x+1)+1), then substitute x=0."]]),

L('Application of differentiation','Application of differentiation',[
 ['Rate of change','If s is displacement, velocity v = ds/dt and acceleration a = dv/dt. For area A = πr², dA/dr = 2πr, so dA/dt = 2πr × dr/dt (chain rule).'],
 ['Stationary points','Set dy/dx = 0 and solve for x. Then use d²y/dx²: positive means a minimum, negative a maximum. Substitute x into y for the value.'],
 ['Maximum and minimum problems','Write the quantity as a function of one variable (use the constraint to eliminate the other), differentiate, set to zero and interpret. For a fixed perimeter 40 m, a rectangle’s area is largest when it is a square (10 m × 10 m).'],
 ['Curve sketching hints','Gradient zero → turning point; sign of the gradient → increasing or decreasing; check second derivative; use the y-intercept for the shape.']
],'y = x² − 4x + 7: dy/dx = 2x − 4 = 0 → x = 2; y = 3; d²y/dx² = 2 > 0, so a minimum of 3.',[
 ['Find the x-value of the turning point of y = x² − 6x + 1.',['3','−3','6','1'],0,'2x − 6 = 0.'],
 ['s = 5t² + 2t. Find the velocity at t = 3.',['32','45','17','30'],0,'v = 10t + 2.'],
 ['y = −x² + 4x. The turning point is a ___.',['maximum','minimum','point of inflexion','zero'],0,'Second derivative is −2.'],
 ["For y=x³−3x, which stationary point is a minimum?",["(1,−2)","(−1,2)","(1,2)","(−1,−2)"],0,"y′=0 at ±1; y″=6x is positive at x=1."],
 ["A rectangle has perimeter 40 cm. Which dimensions give the greatest area?",["10 cm by 10 cm","8 cm by 12 cm","5 cm by 15 cm","6 cm by 14 cm"],0,"For fixed perimeter, a square has the greatest area."],
 ["The radius of a circle increases at 2 cm/s. Find dA/dt when r=5 cm.",["20π cm²/s","10π cm²/s","5π cm²/s","40π cm²/s"],0,"A=πr², so dA/dt=2πr(dr/dt)=2π×5×2=20π cm²/s."]]),

L('Integration','Integration',[
 ['Reverse of differentiation','∫ axⁿ dx = a xⁿ⁺¹/(n + 1) + c (n ≠ −1). ∫ cos x dx = sin x + c; ∫ sin x dx = −cos x + c. Always add + c for an indefinite integral.'],
 ['Definite integrals','∫ₐᵇ f(x) dx = F(b) − F(a), where F is any antiderivative. No constant is needed. Example: ∫₁² 3x² dx = [x³]₁² = 8 − 1 = 7.'],
 ['Area under a curve','The area between y = f(x), the x-axis, x = a and x = b is ∫ₐᵇ f(x) dx, provided f is above the axis. If the curve is below the axis the integral is negative, so take the absolute value.'],
 ['Trigonometric integrals','Use the reverse-derivative pairs: ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C; ∫sec x tan x dx = sec x + C; ∫cosec x cot x dx = −cosec x + C. These follow by differentiating tan x, −cot x, sec x and −cosec x respectively. Angles are in radians when using calculus.'],
 ['Worked trigonometric examples','∫(3sec²x − 2cos x)dx = 3tan x − 2sin x + C. Also, ∫₀^(π/4) sec²x dx = [tan x]₀^(π/4) = 1 − 0 = 1. For a definite integral, evaluate the antiderivative at the upper limit and subtract its value at the lower limit.'],
 ['Finding the constant','If dy/dx = 2x and the curve passes through (1, 5): y = x² + c, 5 = 1 + c, so c = 4 and y = x² + 4.']
],'Area under y = x² from 0 to 3: [x³/3]₀³ = 9. Trigonometric example: ∫(2sec²x + 3cosec²x)dx = 2tan x − 3cot x + C.',[
 ['∫ (6x² + 2) dx = ___',['2x³ + 2x + c','12x + c','6x³ + 2x + c','2x³ + c'],0,'Raise each power and divide.'],
 ['Evaluate ∫₀² (2x + 1) dx.',['6','5','4','2'],0,'[x² + x]₀² = 6.'],
 ['∫ cos x dx = ___',['sin x + c','−sin x + c','cos x + c','−cos x + c'],0,'Reverse of d/dx sin x.'],
 ["Evaluate ∫(4x³−6x)dx.",["x⁴−3x²+C","4x⁴−6x²+C","x⁴−6x²+C","x³−3x+C"],0,"Integrate each term using the reverse power rule."],
 ["Evaluate ∫₀¹ 3x² dx.",["1","3","1/3","0"],0,"Antiderivative is x³; 1³−0³=1."],
 ["Evaluate ∫(6x²−4x+3) dx.",["2x³−2x²+3x+C","18x−4+C","2x³−4x²+3+C","6x³−2x²+3x+C"],0,"Integrate each term: 6x²→2x³, −4x→−2x², 3→3x."],
 ["Evaluate ∫(4sec²x−3cos x)dx.",["4tan x−3sin x+C","4tan x+3sin x+C","4sec x−3sin x+C","4cot x−3cos x+C"],0,"∫sec²x dx=tan x and ∫cos x dx=sin x."],
 ["Evaluate ∫₀^(π/4) sec²x dx.",["1","0","π/4","√2"],0,"The antiderivative is tan x; tan(π/4)−tan(0)=1."],
 ["Which is an antiderivative of cosec²x?",["−cot x+C","cot x+C","cosec x+C","−sec x+C"],0,"d(cot x)/dx=−cosec²x, so the antiderivative is −cot x+C."],
 ["Evaluate ∫(sec x tan x + 2cosec²x)dx.",["sec x−2cot x+C","tan x+2cot x+C","sec x+2cot x+C","−sec x−2cot x+C"],0,"∫sec x tan x dx=sec x and ∫cosec²x dx=−cot x."]]),

L('Representation of data','Representation of data',[
 ['Count before drawing','A survey of 12 households reports 0, 1, 2 or 3 bicycles. Frequencies are 2, 5, x and 1. Each household enters once, so x = 12 − 8 = 4. At most one bicycle means 2 + 5 = 7 households. The frequency 5 gives the height of the second bar and its pie sector is 5/12 × 360° = 150°.<svg viewBox="0 0 300 152" width="100%" role="img" aria-label="Households by bicycle count. Bars for 0, 1, 2 and 3 bicycles rise to 2, 5, 4 and 1 households"><path d="M30 20V121H286" fill="none" stroke="currentColor"/><path d="M40 121v-36h36v36M100 121v-90h36v90M160 121v-72h36v72M220 121v-18h36v18" fill="#0e9488"/><g font-size="12" fill="currentColor"><text x="4" y="13">Households</text><text x="55" y="80">2</text><text x="115" y="26">5</text><text x="175" y="44">4</text><text x="235" y="98">1</text><text x="55" y="135">0</text><text x="115" y="135">1</text><text x="175" y="135">2</text><text x="235" y="135">3</text><text x="110" y="150">Bicycles</text></g></svg>Use separated bars for distinct categories. A truncated scale can exaggerate differences. Check the axis labels before comparing heights.'],
 ['Frequency tables','A frequency distribution lists each value (or class) and how often it occurs. Total frequency Σf = number of observations. Class width = upper boundary − lower boundary.'],
 ['Bar charts and histograms','Bar charts have gaps and height = frequency. Histograms use continuous classes with no gaps; for unequal widths use frequency density = frequency ÷ class width.'],
 ['Pie charts','Angle for a category = frequency/total × 360°. To read a pie chart: frequency = angle/360° × total.'],
 ['Reading graphs','Always read the scale and labels first; check units and scales. In a histogram with unequal class widths, compare frequency densities (frequency divided by class width), not raw frequencies. Bar area represents frequency.'],
 ['Worked histogram interpretation','Classes 0-10, 10-20 and 20-40 have frequencies 12, 18 and 20. Widths are 10, 10 and 20, so frequency densities are 1.2, 1.8 and 1.0. <svg viewBox="0 0 300 154" width="100%" role="img" aria-label="Histogram from zero to forty. The widest class has the largest area but is shortest."><g fill="#0e9488" stroke="currentColor"><rect x="40" y="58" width="60" height="60"/><rect x="100" y="28" width="60" height="90"/><rect x="160" y="68" width="120" height="50"/></g><g fill="currentColor" font-size="12"><text x="5" y="14">Frequency density</text><text x="12" y="32">1.8</text><text x="12" y="60">1.2</text><text x="12" y="76">1.0</text><text x="36" y="133">0</text><text x="94" y="133">10</text><text x="154" y="133">20</text><text x="273" y="133">40</text><text x="108" y="149">Class boundary</text></g></svg>The second class has the tallest bar, but the last class has the greatest frequency. This distinction matters because bar height is density while bar area represents frequency.'],
 ['Grouped median and modal class','For grouped data, estimate median = L + [(N/2 - cf)/f]h, where L is the lower class boundary of the median class, cf is cumulative frequency before it, f is its frequency and h is class width. The modal class has the greatest frequency (or greatest frequency density for unequal widths). For equal-width classes, estimated mode = L + [(f1-f0)/(2f1-f0-f2)]h.']
],'Frequencies 10, 20, 30 and 40 total 100: the third sector is 30/100 × 360° = 108°. Histogram: classes 0-10, 10-20, 20-40 with frequencies 12,18,20 have densities 1.2,1.8,1.0. Grouped median: frequencies 5,9,6 in classes 0-10,10-20,20-30 give N=20 and median class 10-20; estimate =10+[(10-5)/9]×10=15.56.',[
 ['In a pie chart, a sector of 90° represents 30 pupils. The total number of pupils is ___.',['120','90','360','60'],0,'The whole group corresponds to 360°. Equate the fraction of the group to the sector angle divided by 360°. 30 × 360/90 = 120.'],
 ['Frequencies 6, 9, 15 give a pie sector for 9 of ___.',['108°','90°','54°','72°'],0,'The whole group corresponds to 360°. Equate the fraction of the group to the sector angle divided by 360°. 9/30 × 360° = 108°.'],
 ['A class has boundaries 10–20 and frequency 30. The frequency density is ___.',['3','30','0.3','300'],0,'The rectangle area equals frequency. Divide that area by the class width to find the height. 30 ÷ 10 = 3.'],
 ["A histogram class has width 6 and frequency 24. Find its frequency density.",["4","6","18","144"],0,"The rectangle area equals frequency. Divide that area by the class width to find the height. Frequency density=24/6=4."],
 ["A 72° pie-chart sector represents a category in a group of 250. Find the frequency.",["50","72","100","25"],0,"The whole group corresponds to 360°. Equate the fraction of the group to the sector angle divided by 360°. 72/360×250=50."],
 ["A histogram class has frequency 18 and width 6. Find its frequency density.",["3","6","12","108"],0,"The rectangle area equals frequency. Divide that area by the class width to find the height. Frequency density=18/6=3."],
 ["Histogram classes 0–10, 10–20 and 20–40 have frequencies 12, 18 and 20. Which class has the greatest frequency?",["20–40","10–20","0–10","All are equal"],0,"The last class has frequency 20, the greatest, although the 10–20 class has the greatest frequency density and tallest bar."],
 ["The mean of 4, 6, 8, 10 and x is 8. Find x.",["12","10","8","14"],0,"To recover a missing value, multiply the target mean by the number of observations and subtract the known sum. Total required=5×8=40; known sum=28; x=12."]]),

L('Measures of location','Measures of location',[
 ['Which typical value?','For 2, 3, 3, 5, 27 the total is 40. Mean = 8, median = 3 and mode = 3. The unusually large final value pulls the mean upwards, so the median better describes the middle household. When distinct values tie for the highest count, list each mode. Do not take their average.'],
 ['Mean, median and mode','Mean = Σx/n (or Σfx/Σf for a frequency table). Median is the middle value of ordered data (average of the two middle values if n is even). Mode is the most frequent value.'],
 ['Grouped data','Use class mid-points x. Mean = Σfx/Σf. The modal class has the highest frequency (or frequency density for unequal class widths); the median class contains the (N/2)th value on the cumulative frequency. Estimate grouped median with L+[(N/2-cf)/f]h. For equal-width classes, grouped mode = L+[(f1-f0)/(2f1-f0-f2)]h, where f1 is modal frequency and f0,f2 are adjacent frequencies.'],
 ['Cumulative frequency and the ogive','Plot cumulative frequency against the upper class boundary and join the points. Median = value at n/2; lower quartile at n/4; upper quartile at 3n/4; the percentile p at p/100 × n.'],
 ['Using the mean','If the mean of n numbers is m, their total is nm. When a new value is added, the new total = old total + value and the new mean = new total ÷ (n + 1).'],
 ['Grouped mean — worked method','For grouped data, use each class midpoint as the representative value. Example: classes 0–10, 10–20, 20–30 with frequencies 2, 3, 5 have midpoints 5, 15, 25. Then Σfx=2(5)+3(15)+5(25)=180 and Σf=10, so estimated mean=18. This is an estimate because individual observations are not known.'],
 ['Ogive reading — quartiles and interquartile range','For total frequency N, read Q1 at cumulative frequency N/4 and Q3 at 3N/4 on a cumulative-frequency curve. The interquartile range is Q3−Q1. If a required cumulative frequency falls between plotted points, interpolate along the relevant straight segment; state that the result is an estimate.'],
 ['Ogive coordinate-reading example','Suppose an ogive passes through (0,0), (10,5), (20,14) and (30,20), where each pair is (upper class boundary, cumulative frequency). There are N=20 observations. Q1 is read at CF=5, giving about 10; the median is read at CF=10. Interpolating between (10,5) and (20,14): x=10+[(10−5)/(14−5)]×10≈15.56. Q3 is read at CF=15, between (20,14) and (30,20): x≈21.67. These are graphical estimates.<svg viewBox="0 0 300 183" width="100%" role="img" aria-label="Cumulative frequency graph rising through (0,0), (10,5), (20,14), (30,20). The horizontal at 10 meets it above 15.56."><g fill="none"><path stroke="currentColor" d="M32 19V140H280"/><path stroke="#0e9488" stroke-width="3" d="M32 140L112 110L192 56L272 20"/><path stroke="currentColor" stroke-dasharray="4 3" d="M32 80H156.44V140"/></g><g fill="currentColor" font-size="12"><text x="6" y="12">Cumulative frequency</text><text x="10" y="24">20</text><text x="10" y="60">14</text><text x="10" y="84">10</text><text x="17" y="114">5</text><text x="27" y="155">0</text><text x="105" y="155">10</text><text x="138" y="155">15.56</text><text x="186" y="155">20</text><text x="265" y="155">30</text><text x="102" y="176">Upper boundary</text></g></svg>For the 90th percentile use 18 of the 20 observations. Read horizontally to the line then down, giving 20 + (18 − 14) × 10/6 ≈ 26.67.'],
 ['Grouped mode — worked calculation','For equal-width classes 0–10, 10–20, 20–30 with frequencies 4, 10, 6, the modal class is 10–20. Here L=10, h=10, f1=10, f0=4 and f2=6. Estimated mode =10+[(10−4)/(2×10−4−6)]×10=10+(6/10)×10=16. The result is an estimate because the raw observations are not available.']
],'Mean of 5, 7, 9, x is 8, so x = 32 − 21 = 11. Grouped median: frequencies 5,9,6 in classes 0-10,10-20,20-30 give N=20 and median≈10+[(10-5)/9]×10=15.56. On an ogive, read median at N/2 and quartiles at N/4 and 3N/4.',[
 ['Median of 2, 9, 4, 7, 5.',['5','4','7','9'],0,'Sort the observations before locating the centre. With two middle values take their average. Ordered: 2, 4, 5, 7, 9. The third value, 5, is central.'],
 ['The mean of 4 numbers is 6. Three of them are 3, 5 and 8. The fourth is ___.',['8','6','10','7'],0,'The required total is four times the mean, giving 24. Subtract the three known values, whose sum is 16. 24 − 16 = 8.'],
 ['The mode of 2, 3, 3, 4, 4, 4, 5 is ___.',['4','3','5','2'],0,'Count each distinct value. 2 occurs 1 time, 3 occurs 2 times, 4 occurs 3 times, 5 occurs 1 time. The highest count belongs to 4, the mode.'],
 ["Find the median of 3, 9, 5, 11, 7, 13.",["8","7","9","10"],0,"Sort the observations before locating the centre. With two middle values take their average. Ordered data: 3,5,7,9,11,13; median=(7+9)/2=8."],
 ["Grouped classes 0-10, 10-20, 20-30 have frequencies 5, 9, 6. Estimate the median.",["15.56","10","20","18.5"],0,"The tenth observation lies in the second class. The first five observations precede it, leaving five ninths of the class width to interpolate. N=20; median class 10-20. Median≈10+[(10-5)/9]×10=15.56."],
 ["In a histogram with unequal class widths, the height of each bar represents the ___.",["frequency density","class midpoint","cumulative frequency","class width"],0,"For unequal class widths, frequency density=frequency÷class width; bar area represents frequency."],
 ["Grouped classes 0–10, 10–20 and 20–30 have frequencies 2, 3 and 5. Estimate the mean.",["18","15","20","16"],0,"Midpoints are 5,15,25; Σfx=10+45+125=180 and Σf=10, so mean=18."],
 ["An ogive represents 80 observations. At what cumulative frequency is the upper quartile read?",["60","20","40","80"],0,"The upper quartile cuts off the highest quarter of observations. The interquartile range spans the middle half. Q3 is at 3N/4=3×80/4=60."],
 ["The lower and upper quartiles are 12 and 27. Find the interquartile range.",["15","39","9","2.25"],0,"The upper quartile cuts off the highest quarter of observations. The interquartile range spans the middle half. IQR=Q3−Q1=27−12=15."],
 ["Classes 0–10, 10–20 and 20–30 have frequencies 4, 10 and 6. Estimate the mode for equal class widths.",["16","15","20","14"],0,"The tallest class exceeds the preceding frequency by six and the next one by four. Move six tenths of the class width from its lower boundary. Modal class 10–20; mode=10+[(10−4)/(20−4−6)]×10=16."],
 ["An ogive passes through (10,5) and (20,14). Estimate the data value at cumulative frequency 10 by linear interpolation.",["15.56","16.67","14.44","20"],0,"The cumulative count increases by nine as the boundary increases by ten. Move five ninths of that horizontal distance. x=10+[(10−5)/(14−5)]×10=15.56 approximately."]
]),

L('Measures of dispersion','Measures of dispersion',[
 ['What changes when results are grouped?','Suppose 8 times in minutes fall into [0,10), [10,20), [20,30) with frequencies 2, 4, 2. A square bracket includes the endpoint and a round bracket excludes it. The exact range is unknown. Using extreme boundaries gives an estimate of 30 minutes. Use midpoints 5, 15, 25 for the other estimates. The mean is (2×5 + 4×15 + 2×25)/8 = 15. Mean absolute deviation = (2×10 + 4×0 + 2×10)/8 = 5 minutes. Variance = (2×100 + 4×0 + 2×100)/8 = 50 min². The standard deviation is √50 ≈ 7.07 minutes. Only the variance carries squared units.'],
 ['Range and mean deviation','Range = largest − smallest. Mean deviation = Σ|x − x̄| / n; use |x − x̄| for each value.'],
 ['Variance and standard deviation','Population variance = Σ(x − x̄)²/N (for a frequency table Σf(x − x̄)²/Σf, where N = Σf). Population standard deviation = √(population variance). If a question asks for sample variance, use the sample divisor n − 1 instead; do not mix the two conventions. Equivalent form: variance = Σx²/n − x̄².'],
 ['Interpreting','A larger standard deviation means more spread. Adding a constant to every value does not change the spread; multiplying by k multiplies the standard deviation by |k| and the variance by k². A reflection cannot make a spread negative.'],
 ['Steps','1) Find the mean. 2) Find each deviation. 3) Square for population variance or take absolute values for mean deviation. 4) Divide by N (or total frequency) for population variance; divide by n-1 for sample variance. For grouped mean deviation use Σf|x-mean|/Σf with class midpoints. For grouped population standard deviation use the square root of Σf(x-mean)^2/Σf.'],
 ['Grouped dispersion — worked frequency-table calculation','For values 2, 4, 6 with frequencies 1, 2, 1, total frequency N=4 and mean x̄=(2+8+6)/4=4. The absolute deviations are 2, 0, 2, so Σf|x−x̄|=1(2)+2(0)+1(2)=4 and mean deviation=4/4=1. Squared deviations are 4, 0, 4, so Σf(x−x̄)²=1(4)+2(0)+1(4)=8. Population variance=8/4=2 and population standard deviation=√2≈1.414. This uses class values as exact observations; for grouped intervals, use class midpoints and report estimates.']
],'Data 2, 4, 6, 8: x̄ = 5; squared deviations 9, 1, 1, 9; variance = 20/4 = 5. Grouped data: values 2,4,6 with frequencies 1,2,1 have mean 4; mean deviation=(1×2+2×0+1×2)/4=1; population variance=(1×4+2×0+1×4)/4=2 and standard deviation=√2.',[
 ['Range of 12, 5, 19, 8.',['14','7','24','19'],0,'Subtract the smallest observation from the largest. The original order of the observations does not affect these extremes. 19 − 5 = 14.'],
 ['Variance of 1, 3, 5.',['8/3','2','4','3'],0,'The population mean is 3. Square each deviation to obtain 4, 0 and 4. Divide their sum by the three observations. Deviations −2, 0, 2: 8/3.'],
 ['Each value in a data set is multiplied by 3. The standard deviation is ___.',['multiplied by 3','unchanged','multiplied by 9','increased by 3'],0,'Tripling each value also triples its distance from the mean. Variance increases by a factor of nine, so standard deviation triples. Spread scales with k.'],
 ["Find the range of 4, 9, 13, 21 and 16.",["17","12","21","25"],0,"Subtract the smallest observation from the largest. The original order of the observations does not affect these extremes. Range=21−4=17."],
 ["Find the population variance of 2, 4, 6 and 8.",["5","4","6","10"],0,"Mean=5; squared deviations sum to 20; divide by 4."],
 ["The values 2, 4, 6, 8 have frequencies 1, 2, 3, 4 respectively. Find the population variance.",["4","5","6","8"],0,"The weighted mean is 6. The weighted squared-deviation sum is 1(16)+2(4)+3(0)+4(4)=40; divide by total frequency 10 to get variance 4."],
 ["Find the mean deviation about the mean for 2, 4, 6 and 8.",["2","1","√5","5"],0,"The mean is 5. The absolute deviations are 3, 1, 1 and 3; their mean is 8/4=2."],
 ["For a frequency distribution, the population standard deviation is the square root of the ___.",["population variance","range","mean deviation","median"],0,"By definition, standard deviation is the non-negative square root of variance."],
 ["Values 2, 4 and 6 have frequencies 1, 2 and 1. Find the population variance.",["2","1","4","√2"],0,"Mean=4; weighted squared deviations=4+0+4=8; divide by total frequency 4 to get 2."],
 ["For values 2, 4 and 6 with frequencies 1, 2 and 1, find the grouped mean deviation about the mean.",["1","2","√2","4"],0,"Mean=4; weighted absolute deviations=1(2)+2(0)+1(2)=4; divide by total frequency 4 to get 1."],
 ["For values 2, 4 and 6 with frequencies 1, 2 and 1, find the population standard deviation.",["√2","2","1","2√2"],0,"Count both occurrences of four when finding the mean and dividing the sum of squares. Mean=4; weighted squared deviations=1(4)+2(0)+1(4)=8; variance=8/4=2; standard deviation=√2."]
]),

L('Permutation and combination','Permutation and combination',[
 ['Counting principles','If one task can be done in m ways and another in n ways, both can be done in m × n ways. n! = n(n − 1)…1 and 0! = 1.'],
 ['Permutations','ⁿPᵣ = n!/(n − r)! counts ordered arrangements of r from n. Words with repeated letters: n!/(p! q!…). Circular arrangements of n objects: (n − 1)!.'],
 ['Circular arrangements — worked examples','For n distinct people seated around a round table, rotations are considered the same, so the number of arrangements is (n−1)!. Six people can therefore sit in 5! = 120 ways. If two named people must sit together, treat them as one block: the block plus the other four people gives five units around the table, arranged in 4! ways; the pair can swap places in 2 ways. Total = 4!×2 = 48. This round-table rule does not automatically apply to a necklace where turning the object over may also count as the same arrangement.'],
 ['Combinations','ⁿCᵣ = n!/(r!(n − r)!) counts selections where order does not matter. ⁿCᵣ = ⁿCₙ₋ᵣ. Choose a committee of 3 from 8: 8C3 = 56.'],
 ['Restrictions','Treat objects that must stay together as one block, then arrange the block inside itself. For a circular restriction, arrange the resulting units around the table using (units−1)!, then multiply by the internal arrangements of the block. For “at least one”, subtract the “none” case from the total.']
],'Arrangements of MATHEMATICS are 11!/(2! 2! 2!), because M, A and T each appear twice.',[
 ['How many ways can 4 books be arranged on a shelf?',['24','16','12','4'],0,'4!.'],
 ['Find 6C2.',['15','30','12','8'],0,'6!/(2! 4!).'],
 ['Arrangements of the letters of LEVEL.',['30','60','120','15'],0,'The five positions would give 120 permutations if all letters differed. Divide by two for the two Ls and by two again for the two Es to get 30.'],
 ["How many ordered selections of two different objects can be made from seven?",["42","21","14","49"],0,"⁷P₂=7×6=42."],
 ["How many committees of three can be selected from ten people?",["120","720","30","90"],0,"¹⁰C₃=120."],
 ["How many distinct arrangements can be made from the letters of LEVEL?",["30","60","120","20"],0,"5!/(2!×2!)=30 because L and E each repeat twice."],
 ["In how many ways can 6 distinct people sit around a round table?",["120","720","24","60"],0,"Circular rotations are identical, so (6−1)!=5!=120."],
 ["Five people sit around a round table. In how many arrangements can they sit?",["24","120","20","60"],0,"The number of circular arrangements is (5−1)!=24."],
 ["Six people sit around a round table. In how many arrangements can two specified people sit together?",["48","24","120","240"],0,"Treat the pair as one block with four others: 4! circular arrangements, multiplied by 2 internal orders, giving 48."],
 ["Seven people sit around a round table. How many arrangements have two specified people NOT together?",["480","240","360","720"],0,"Total is 6!=720. Together: treat the pair as a block, giving 5!×2=240. Not together=720−240=480."]]),

L('Probability','Probability',[
 ['Basics','P(event) = favourable outcomes ÷ total outcomes, between 0 and 1. P(not A) = 1 − P(A). Experimental probability = number of successes ÷ number of trials.'],
 ['Addition rule','Mutually exclusive events: P(A or B) = P(A) + P(B). Otherwise P(A or B) = P(A) + P(B) − P(A and B).'],
 ['Multiplication rule','Independent events: P(A and B) = P(A) × P(B). Without replacement, the second probability changes: P(two reds) = 4/10 × 3/9 for 4 reds in 10 balls.'],
 ['Useful tricks','“At least one” = 1 − P(none). Two dice: 36 outcomes; sum 7 occurs in 6 ways. Tree diagrams help with several stages.']
],'P(at least one head in 3 tosses) = 1 − (1/2)³ = 7/8.',[
 ['A fair die is thrown. P(a number greater than 4) = ___',['1/3','1/6','2/3','1/2'],0,'5 and 6.'],
 ['P(A) = 0.3, P(B) = 0.5, independent. P(A and B) = ___',['0.15','0.8','0.2','0.35'],0,'Multiply.'],
 ['A bag has 3 red and 2 blue balls. Two are drawn without replacement. P(both blue) = ___',['1/10','4/25','1/5','2/5'],0,'2/5 × 1/4.'],
 ['A coin is tossed 100 times and lands heads 58 times. What is the experimental probability of heads?',['0.58','0.42','0.50','58'],0,'Experimental probability=58/100=0.58.'],
 ['Events A and B are mutually exclusive. If P(A)=0.35 and P(B)=0.25, find P(A or B).',['0.60','0.0875','0.10','0.75'],0,'For mutually exclusive events, P(A∪B)=P(A)+P(B)=0.35+0.25=0.60.'],
 ['P(A)=0.6, P(B)=0.5 and P(A∩B)=0.2. Find P(A or B).',['0.9','1.1','0.3','0.8'],0,'Use the general addition rule: 0.6+0.5−0.2=0.9.'],
 ['If P(A)=0.27, find the probability that A does not occur.',['0.73','0.27','1.27','0.37'],0,'P(A′)=1−P(A)=1−0.27=0.73.'],
 ['A fair die is thrown once. Find the probability of obtaining an even number or a number greater than 4.',['2/3','1/2','1/3','5/6'],0,'Even outcomes are {2,4,6}; outcomes greater than 4 are {5,6}. Their union is {2,4,5,6}, so P=4/6=2/3.']
])
];

// M01-O01.1
LESSONS_MATHS.find(c=>c.topic==="Number bases and modular arithmetic").body.push(["Add with carries in base five", "Five units make one bundle. Add 34₅ and 23₅ from the right. Four plus three makes seven units, so write 2 and carry one bundle. Three bundles plus two plus the carry makes six bundles. Exchange five for a higher bundle. The result is 112₅. Check in decimal using 19 + 13 = 32. A digit 5 can never remain in a base-five answer."]);

// M01-O03.4
LESSONS_MATHS.find(c=>c.topic==="Number bases and modular arithmetic").body.push(["Solve linear congruences", "The symbol ≡ means equal remainders under the stated modulus. Solve 3x ≡ 5 (mod 7). Since 3 × 5 leaves remainder 1, multiplying both sides by 5 gives x ≡ 25 ≡ 4. Check 3 × 4 = 12. Ordinary cancellation can lose answers. For 2x ≡ 4 (mod 6), both 2 and 5 work among residues 0 to 5. Divide the modulus too, giving x ≡ 2 (mod 3)."]);

// M01-O03.5
LESSONS_MATHS.find(c=>c.topic==="Number bases and modular arithmetic").body.push(["Interpret a periodic event", "Think of weekdays as a wheel. If a clinic opens every ten days starting Monday, which day is its fourth opening? Count three gaps, giving 30 days. Four complete weeks leave two days, so move two spaces to Wednesday. Starting at zero prevents counting the first opening as an elapsed interval."]);

// M13-O01.5
LESSONS_MATHS.find(c=>c.topic==="Loci").body.push(["Path length on a circular locus", "A point always 6 m from a peg traces a circle. It turns through 120°. The path length is the fraction of a full turn times the circumference, (120/360) × 2π × 6 = 4π m. Do not measure the straight chord between endpoints. A return along the same arc doubles distance but leaves zero displacement."]);

// M13-O01.6
LESSONS_MATHS.find(c=>c.topic==="Loci").body.push(["Accessible area and boundaries", "A goat is tied with a 4 m rope at the outside corner of a rectangular shed. Both adjacent walls extend beyond the rope. The walls block a right angle, leaving 270° accessible. The swept area is (270/360) × π × 4² = 12π m². The boundary arc alone describes the taut rope. The animal can also reach points inside it."]);

// M20-O01.3
LESSONS_MATHS.find(c=>c.topic==="Measures of location").body.push(["Modes and ties", "A mode is a value with the greatest frequency. For 2, 2, 3, 6, 6, 9 the counts are two, one, two and one. Both 2 and 6 are modes. Their average 4 never occurred. If one more 6 arrives, only 6 remains modal. In school questions, distinct observations each occurring once are normally described as having no mode."]);

// M21-O01.5
LESSONS_MATHS.find(c=>c.topic==="Measures of dispersion").body.push(["Shifts and scaling of spread", "Add 5 to every score. Each score and the mean rise together, so deviations stay unchanged. Multiply all scores by −2 instead. Distances from the mean double and squared distances quadruple. For Y = 5 − 2X and variance of X equal to 9, the variance of Y is 36 and its standard deviation is 6. The negative sign reverses order, not the sign of spread."]);

// M06-O01.1
LESSONS_MATHS.find(c=>c.topic==="Variation").body.push(["Direct variation and linear proportionality", "If three identical tickets cost ₦900, the constant cost per ticket is 900/3 = ₦300. Write cost C = 300n. Five tickets cost ₦1500. Double the tickets and cost doubles. A flat booking fee of ₦100 would make C = 300n + 100. That graph is straight but misses the origin, so proportionality fails."]);

// M06-O01.2
LESSONS_MATHS.find(c=>c.topic==="Variation").body.push(["Power and root laws of variation", "If y varies as the square root of x, write y = k√x. Given y = 6 when x = 4, k = 3. At x = 36, y = 18. Check the factor. Multiplying x by nine triples y. Under a square law y = kx² the same change would multiply y by 81. Read the exponent before substituting."]);

// M04-O03.2
LESSONS_MATHS.find(c=>c.topic==="Sets and Venn diagrams").body.push(["Apply absorption with sets", "Let A be science pupils and B be boarders. Everyone in A ∩ B already belongs to A, so A ∪ (A ∩ B) = A. Conversely A ∪ B contains all of A, so A ∩ (A ∪ B) = A. Check by shading the inner bracket first. Pupils belonging only to B never survive the second intersection."]);

// M17-O01.2
LESSONS_MATHS.find(c=>c.topic==="Application of differentiation").body.push(["Geometric and related rates", "A circular stain expands at 2 cm/s. When its radius is 3 cm, how quickly is its area growing? From A = πr², dA/dt = 2πr × dr/dt. Substitute only after differentiating to obtain 12π cm²/s. The circumference 6π cm needs the radial speed as a factor. Setting r to 3 too early would wrongly give a constant area."]);

// M22-O01.5
LESSONS_MATHS.find(c=>c.topic==="Permutation and combination").body.push(["Seating constraints", "Five different friends sit in a row. For Ada and Bola together, treat them as one block. Arrange four objects in 4! ways and the block internally in two ways. There are 48 acceptable orders. For seats apart subtract these from 5! to get 72. A numbered row has distinct ends, so do not divide by the number of seats as for a circular table."]);

// M23-O01.1
LESSONS_MATHS.find(c=>c.topic==="Probability").body.push(["Estimate probability from observed frequencies", "A bus arrived late on 12 of 80 comparable mornings. Its relative frequency of lateness is 12/80 = 0.15. For 40 similar mornings expect about 6 late arrivals, not necessarily exactly six. A change of timetable can make the old observations a poor guide. Always count trials as well as successes."]);

// M23-O01.6
LESSONS_MATHS.find(c=>c.topic==="Probability").body.push(["Use complements for at least one", "The opposite of at least one success is no successes. For three independent fair coin tosses the chance of no heads is (1/2)³ = 1/8. Subtract from 1 to get 7/8. Exactly one head is different, with only three favourable sequences out of eight. The complement rule works without independence, but multiplying unchanged probabilities needs it."]);

// M03-O01.2
LESSONS_MATHS.find(c=>c.topic==="Indices, logarithms and surds").body.push(["Normalise scientific notation", "Place one nonzero digit before the decimal point. For (6 × 10⁵)(4 × 10⁻³), multiply coefficients and add exponents to get 24 × 10². Rewrite 24 as 2.4 × 10, giving 2.4 × 10³. Check by expanding to 2400. Moving the decimal left without increasing the exponent would shrink the number."]);

// M17-O01.6
LESSONS_MATHS.find(c=>c.topic==="Application of differentiation").body.push(["Check boundary extrema", "Find the largest value of f(x) = x² − 4x on 0 ≤ x ≤ 5. The derivative 2x − 4 vanishes at 2. Compare f(2) = −4 with f(0) = 0 and f(5) = 5. The maximum is 5 at the right endpoint. A stationary point alone cannot decide an absolute maximum on a closed interval."]);

// M07-O01.2
LESSONS_MATHS.find(c=>c.topic==="Inequalities").body.push(["Identify integer solutions", "Solve −3 < 2x + 1 ≤ 7 by subtracting 1 throughout and dividing by 2. This gives −2 < x ≤ 3. The integer solutions are −1, 0, 1, 2 and 3. Use an open circle at −2 and a closed circle at 3. If dividing by a negative number, reverse each comparison sign."]);

// M03-O06.1
LESSONS_MATHS.find(c=>c.topic==="Indices, logarithms and surds").body.push(["Collect like radicals", "Simplify before collecting. √12 + √27 − √8 becomes 2√3 + 3√3 − 2√2 by taking out square factors. Only the first two terms share the same remaining radical, giving 5√3 − 2√2. Check the common error √9 + √16 = √25 by evaluating each side. The left gives 7 and the right gives 5."]);

// M12-O01.1
LESSONS_MATHS.find(c=>c.topic==="Mensuration").body.push(["Plane figures and perpendicular height", "A trapezium has parallel sides 6 cm and 10 cm and perpendicular height 4 cm. Two identical copies form a parallelogram with base 16 cm. Halve 16 × 4 to obtain 32 cm² for one trapezium. The sloping side cannot replace the perpendicular height. Perimeter instead needs every outside length, which these three measurements alone need not determine."]);

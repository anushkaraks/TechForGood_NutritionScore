import { FOODS } from './data';
import type { FoodEntry, FoodProfile, MealPlan, NutritionResult } from './types';

const clamp=(n:number,min=0,max=100)=>Math.min(max,Math.max(min,Math.round(n)));
const normalize=(s:string)=>s.trim().toLowerCase();
export function findFood(name:string):FoodProfile|undefined { const n=normalize(name); return FOODS.find(f=>normalize(f.name)===n||f.aliases?.some(a=>normalize(a)===n)); }
export function suggestions(query:string){const q=normalize(query); return FOODS.filter(f=>!q||normalize(f.name).includes(q)||f.aliases?.some(a=>normalize(a).includes(q))).slice(0,6);}

export function calculateNutrition(plan:MealPlan):NutritionResult {
 const entries=Object.values(plan).flat(); let protein=0,fiber=0,addedSugar=0,naturalCount=0,known=0;
 const categories=new Set<string>(); const mealBalanced:number[]=[];
 for(const meal of Object.values(plan)){
   const mealCats=new Set<string>();
   meal.forEach(e=>{const f=findFood(e.name);if(!f)return;known++;const q=e.quantity;protein+=f.protein*q;fiber+=f.fiber*q;if(!f.natural)addedSugar+=f.sugar*q;else naturalCount++;categories.add(f.category);mealCats.add(f.category);});
   if(meal.length){const hasProtein=['protein','dairy'].some(c=>mealCats.has(c));const hasPlants=['vegetable','fruit'].some(c=>mealCats.has(c));const hasGrain=['wholeGrain','refinedGrain'].some(c=>mealCats.has(c));mealBalanced.push((hasProtein?40:0)+(hasPlants?35:0)+(hasGrain?25:0));}
 }
 const proteinScore=clamp(protein/60*100);const fiberScore=clamp(fiber/25*100);
 const sugarScore=clamp(100-Math.max(0,addedSugar-10)*3.2+(naturalCount>=3?5:0));
 const diversity=['protein','dairy','vegetable','fruit','wholeGrain','healthyFat'].filter(c=>categories.has(c)).length;
 const balanceBase=mealBalanced.length?mealBalanced.reduce((a,b)=>a+b,0)/mealBalanced.length:0;
 const balanceScore=clamp(balanceBase*.7+(diversity/6*100)*.3);
 const total=clamp(proteinScore*.3+fiberScore*.25+sugarScore*.2+balanceScore*.25);
 const recommendations:string[]=[];const gaps:string[]=[];const positives:string[]=[];
 if(proteinScore<70){gaps.push('Protein intake appears below the daily reference');recommendations.push('Add one protein-rich serving such as eggs, sprouts, lentils, tofu, or curd.');}else positives.push('Protein intake supports satiety and muscle health.');
 if(fiberScore<70){gaps.push('Fiber variety could be stronger');recommendations.push('Add a bowl of vegetables and one whole fruit; choose oats or whole-wheat roti for a simple fiber boost.');}else positives.push('Fiber intake is on track for digestive health.');
 if(sugarScore<70){gaps.push('Added sugar is higher than ideal');recommendations.push('Swap sugary drinks, biscuits, or sweets for water, whole fruit, unsweetened curd, or a small handful of nuts.');}else positives.push('Added sugar is within a sensible range.');
 if(balanceScore<70){gaps.push('One or more meals lack key food groups');recommendations.push('Use the simple plate rule: half vegetables, one quarter protein, and one quarter whole grains.');}else positives.push('Your meals include a useful mix of food groups.');
 if(!categories.has('fruit'))recommendations.push('Include one seasonal whole fruit as a snack or with breakfast.');
 if(!categories.has('vegetable'))recommendations.push('Add at least one cup of colourful vegetables to lunch or dinner.');
 if(recommendations.length===0)recommendations.push('Keep the variety going and rotate protein sources and colourful produce through the week.');
 const status=total>=75?'Good':total>=50?'Moderate':'Needs improvement';
 return {total,status,protein:{score:proteinScore,value:Math.round(protein),target:'60 g reference',label:'Protein',insight:proteinScore>=70?'Strong daily protein coverage':'Add protein across meals'},fiber:{score:fiberScore,value:Math.round(fiber),target:'25 g reference',label:'Fiber',insight:fiberScore>=70?'Good fiber foundation':'More plants and whole grains will help'},sugar:{score:sugarScore,value:Math.round(addedSugar),target:'< 25 g added sugar',label:'Sugar',insight:sugarScore>=70?'Added sugar is well managed':'Reduce sweetened and packaged choices'},balance:{score:balanceScore,value:diversity,target:'6 food groups',label:'Meal balance',insight:balanceScore>=70?'Meals show useful variety':'Build more complete plates'},recommendations:[...new Set(recommendations)].slice(0,5),gaps,positives,analyzedItems:entries.length,calculatedAt:new Date().toISOString()};
}

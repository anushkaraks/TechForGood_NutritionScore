export type MealType = 'breakfast'|'lunch'|'dinner'|'snacks';
export type FoodCategory = 'protein'|'vegetable'|'fruit'|'wholeGrain'|'refinedGrain'|'dairy'|'sugary'|'healthyFat';
export interface FoodProfile { name:string; aliases?:string[]; category:FoodCategory; protein:number; fiber:number; sugar:number; natural:boolean; serving:string; }
export interface FoodEntry { id:string; name:string; quantity:number; }
export type MealPlan = Record<MealType,FoodEntry[]>;
export interface Metric { score:number; value:number; target:string; label:string; insight:string; }
export interface NutritionResult { total:number; status:'Good'|'Moderate'|'Needs improvement'; protein:Metric; fiber:Metric; sugar:Metric; balance:Metric; recommendations:string[]; gaps:string[]; positives:string[]; analyzedItems:number; calculatedAt:string; }

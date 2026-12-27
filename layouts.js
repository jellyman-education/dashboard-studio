// Twenty visual templates: normalized 12-column, 8-row composition.
const P="primary",D="secondary",K="kpi",F="filter";
const tile=(t,x,y,w,h)=>({type:t,x,y,w,h});
const strip=(n,y,h,x=0,w=12,t=K)=>Array.from({length:n},(_,i)=>tile(t,x+i*w/n,y,w/n,h));
const LAYOUTS=[
{id:"five",name:"Two + three",cells:[...strip(2,0,4.5,0,12,P),...strip(3,4.5,3.5,0,12,D)]},
{id:"four",name:"Balanced 2 × 2",cells:[...strip(2,0,4,0,12,P),...strip(2,4,4,0,12,P)]},
{id:"kpi",name:"4 KPIs + 2 charts",cells:[...strip(4,0,2),...strip(2,2,6,0,12,P)]},
{id:"kpi3",name:"3 KPIs + 3 charts",cells:[...strip(3,0,2),...strip(3,2,6,0,12,P)]},
{id:"kpi5",name:"5 KPIs + overview",cells:[...strip(5,0,2),tile(P,0,2,8,6),tile(D,8,2,4,3),tile(D,8,5,4,3)]},
{id:"kpi6",name:"6 KPIs + 4 charts",cells:[...strip(6,0,2),...strip(2,2,3,0,12,P),...strip(2,5,3,0,12,D)]},
{id:"exec",name:"Executive overview",cells:[...strip(4,0,2),tile(P,0,2,7,4),tile(D,7,2,5,4),...strip(3,6,2,0,12,D)]},
{id:"funnel",name:"Performance funnel",cells:[tile(P,0,0,7,8),...strip(2,0,2,7,5,K),tile(D,7,2,5,3),tile(D,7,5,5,3)]},
{id:"hero",name:"Hero + insights",cells:[tile(P,0,0,12,5),...strip(3,5,3,0,12,D)]},
{id:"focus",name:"Focus + sidebar",cells:[tile(P,0,0,8,8),tile(D,8,0,4,2.67),tile(D,8,2.67,4,2.66),tile(D,8,5.33,4,2.67)]},
{id:"compare",name:"Comparison",cells:[tile(P,0,0,6,5),tile(P,6,0,6,5),...strip(4,5,3,0,12,D)]},
{id:"six",name:"Six visualizations",cells:[...strip(3,0,4,0,12,P),...strip(3,4,4,0,12,D)]},
{id:"eight",name:"Eight visualizations",cells:[...strip(4,0,4,0,12,D),...strip(4,4,4,0,12,D)]},
{id:"filtersRight",name:"Right filter panel",cells:[tile(F,10,0,2,8),...strip(3,0,2,0,10,K),tile(P,0,2,6,6),tile(D,6,2,4,3),tile(D,6,5,4,3)]},
{id:"filtersLeft",name:"Left filter panel",cells:[tile(F,0,0,2.5,8),...strip(3,0,2,2.5,9.5,K),...strip(2,2,3,2.5,9.5,P),...strip(2,5,3,2.5,9.5,D)]},
{id:"filtersTop",name:"Top filter strip",cells:[tile(F,0,0,12,1.25),...strip(4,1.25,1.75),tile(P,0,3,7,5),tile(D,7,3,5,2.5),tile(D,7,5.5,5,2.5)]},
{id:"detail",name:"Detail report + filters",cells:[tile(F,0,0,2,8),tile(P,2,0,10,4.75),...strip(2,4.75,3.25,2,10,D)]},
{id:"sidebar",name:"KPI sidebar",cells:[tile(K,0,0,3,2),tile(K,0,2,3,2),tile(K,0,4,3,2),tile(K,0,6,3,2),tile(P,3,0,9,4.5),...strip(2,4.5,3.5,3,9,D)]},
{id:"story",name:"Editorial story",cells:[tile(D,0,0,4,4),tile(P,4,0,8,4),tile(P,0,4,8,4),tile(D,8,4,4,4)]},
{id:"monitor",name:"Monitoring console",cells:[...strip(4,0,1.7),tile(P,0,1.7,6,4),tile(P,6,1.7,6,4),...strip(3,5.7,2.3,0,12,D)]}
];

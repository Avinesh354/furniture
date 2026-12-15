// Snapshot of selected fields from https://dummyjson.com/products/category/furniture
const rows = [
[11,'Annibale Colombo Bed',1899.99,8.57,4.77,88,'Annibale Colombo','Bedroom','annibale-colombo-bed','A luxurious bed frame for a comfortable bedroom.'],
[12,'Annibale Colombo Sofa',2499.99,14.4,3.92,60,'Annibale Colombo','Living','annibale-colombo-sofa','Sophisticated seating with premium upholstery.'],
[13,'Bedside Table African Cherry',299.99,19.09,2.87,64,'Furniture Co.','Bedroom','bedside-table-african-cherry','A functional bedside table with convenient storage.'],
[14,'Knoll Saarinen Executive Conference Chair',499.99,2.01,4.88,26,'Knoll','Office','knoll-saarinen-executive-conference-chair','Modern ergonomic seating for an office or conference room.'],
[15,'Wooden Bathroom Sink With Mirror',799.99,8.8,3.59,7,'Bath Trends','Bathroom','wooden-bathroom-sink-with-mirror','A wooden sink countertop with a matching mirror.']];
export const products=rows.map(([id,title,price,discount,rating,stock,brand,room,slug,description])=>{const base=`https://cdn.dummyjson.com/product-images/furniture/${slug}/`;return {id,title,price,discount,rating,stock,brand,room,description,thumbnail:base+'thumbnail.webp',images:[1,2,3].map(n=>base+n+'.webp')}});
export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);

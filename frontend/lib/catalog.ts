export const categories = ['Kurtas', 'Kurta Sets', 'Bottom Wear', 'Sarees'];
export const fabrics = ['Cotton', 'Linen', 'Silk', 'Handloom'];
export const occasions = ['Everyday', 'Work', 'Festive', 'Celebration'];
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const tones = ['Earthy', 'Muted', 'Warm', 'Deep'];
export const silhouettes = ['Pear', 'Apple', 'Rectangle', 'Hourglass'];
export const heights = ['Petite', 'Regular', 'Tall'];
export const skinTones = ['Warm', 'Cool', 'Neutral', 'Unsure'];
export const products = [
  { id:'ira-linen-kurta', name:'Ira Linen Kurta', category:categories[0], fabric:'Linen', price:2890, image:'ira', shade:'#d6c5aa', tone:'Earthy', occasions:['Everyday','Work'], sizes, silhouettes:['Pear','Rectangle'], heights:['Petite','Regular'], undertones:['Warm','Neutral'], description:'An airy straight-cut kurta with a clean neckline and discreet side-seam pockets.' },
  { id:'neer-cotton-set', name:'Neer Cotton Set', category:categories[1], fabric:'Cotton', price:3690, image:'neer', shade:'#7b8265', tone:'Muted', occasions:['Everyday','Work'], sizes, silhouettes:['Apple','Rectangle'], heights:['Regular','Tall'], undertones:['Cool','Neutral'], description:'A softly tailored kurta and everyday trouser in sage cotton, finished with deep pockets.' },
  { id:'meher-silk-set', name:'Meher Silk Set', category:categories[1], fabric:'Silk', price:5890, image:'meher', shade:'#9b674e', tone:'Warm', occasions:['Festive','Celebration'], sizes:sizes.slice(1), silhouettes:['Pear','Hourglass'], heights:['Regular','Tall'], undertones:['Warm','Neutral'], description:'A cinnamon silk set with an easy drape and subtle sheen for seasonal celebrations.' },
  { id:'avani-handloom-saree', name:'Avani Handloom Saree', category:categories[3], fabric:'Handloom', price:6490, image:'avani', shade:'#654d40', tone:'Deep', occasions:['Festive','Celebration'], sizes:['One size'], silhouettes, heights, undertones:['Warm','Cool','Neutral'], description:'A handloom saree in warm cocoa with a soft fall and a quietly textured border.' },
  { id:'tara-cotton-trouser', name:'Tara Cotton Trouser', category:categories[2], fabric:'Cotton', price:1890, image:'tara', shade:'#d3bd9a', tone:'Earthy', occasions:['Everyday','Work'], sizes:sizes.slice(0,5), silhouettes:['Apple','Hourglass'], heights:['Petite','Tall'], undertones:['Warm','Neutral'], description:'An ivory wide-leg trouser with a comfortable waist and practical side pockets.' },
  { id:'rooh-silk-saree', name:'Rooh Silk Saree', category:categories[3], fabric:'Silk', price:7290, image:'rooh', shade:'#ac827c', tone:'Muted', occasions:['Festive','Celebration'], sizes:['One size'], silhouettes, heights, undertones:['Cool','Neutral'], description:'A dusty rose silk saree with an understated finish and fluid movement.' },
];
export type Product = typeof products[number];
export const money = (value:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
export const imageFor = (product:Product) => '/images/' + product.image + '.webp';
export const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? 'https://wa.me/' + process.env.NEXT_PUBLIC_WHATSAPP_NUMBER : '';
export const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '';
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';

//
// // A pattern
console.log( "26 Alphabets Pattern.......................");

for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 13; j++) {
    if ( j==7-i-1||j==7+i-1||(i==3&&j>7-i-1&&j<7+i-1) ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
// L pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if (j === 0 || i === 6) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
}
console.log("End...");

// U pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( (i==6&&j>0&&j!=6)||(j==0&&i>0&&i<6)||(j==6&&i!=0&&i!=6)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
// V pattern
for (let i = 0; i < 4; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i<=3&&(j==i||j==6-i)||(i>3&&j==3) ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
//T pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (j === 2 || i === 0) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
}
console.log("End...");
//I pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (i === 0 || i === 6 || j===2) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
}
console.log("End...");

// D pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (j==0||(i==6&&j<4)||(i==0&&j<4)||(j==4&&i>0&&i<3)||(j==4&&i>0&&i<6)) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// O pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( (i==0&&j>0&&j!=6)||(i==6&&j>0&&j!=6)||(j==0&&i>0&&i<6)||(j==6&&i!=0&&i!=6)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
// B pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (j==0||(i==6&&j<4)||(i==0&&j<4)||(i==3&&j<4)||(j==4&&i>0&&i<3)||(j==4&&i>0&&i<6)) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");

// E pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0&&j>0||(i==6&&j>0)||(j==0&&i>0&&i<6)||(i==3&&j!==6&&j!==5)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
// F pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0&&j>0||(j==0&&i>0&&i<6)||(i==3&&j!==6&&j!==5)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");

// H pattern
for (let i = 0; i < 6; i++) {
  let row = ""; 
  for (let j = 0; j < 8; j++) {
    if (j === 0 || j==7||i==4-i) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End....");
// N pattern
for (let i = 0; i < 6; i++) {
  let row = ""; 
  for (let j = 0; j < 8; j++) {
    if (j === 0 || j==7 || i==j-1) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// F pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0&&j>0||(j==0&&i>0&&i<6)||(i==3&&j!==6&&j!==5)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End...");
// P pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (j==0||(i==0&&j<4)||(i==3&&j<4)||(j==4&&i>0&&i<3)) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// R pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 5; j++) {
    if (j==0||(i==0&&j<4)||(i==3&&j<4)||(j==4&&i>0&&i<3)||j==i/4||j==i/3+2||j==i/5+1) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// X Pattern
for (let i = 0; i < 6; i++) {
  let row = ""; 
  for (let j = 0; j < 9; j++) {
    if ( i==j-1||i==5-j) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// K pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( j==0 ||i+j==3||i-j==3) {
      row += "*"; 
    } else {
      row += "  ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// M pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( j==0||j==6||(i==j&&j<=3)||(j>=3&&i+j==6) ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// Z pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0||i==6||j==6-i ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// W pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( j==0||j==6||(i>=3&&j==i)||(i>=3&&j==6-i) ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// Y pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i<=3&&(j==i||j==6-i)||(i>3&&j==3) ){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// C pattern

for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0&&j>0||(i==6&&j>0)||(j==0&&i>0&&i<6)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// G pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( i==0&&j>0||(i==6&&j>0)||(j==0&&i>0&&i<6)||(j==6&&i!=2&&i!=3&&i!=1)||(i==3&&j!=1&&j!=2)){
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
  
}

console.log("End.....");
// Q pattern
for (let i = 0; i < 9; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ( (i==0&&j>0&&j!=6)||(i==6&&j>0&&j!=6)||(j==0&&i>0&&i<6)||(j==6&&i!=0&&i!=6)){
      row += "* "; 
    } else {
      row += "  ";
    }
  }
  console.log(row); 
  
}
console.log("End.....");
// J pattern
for (let i = 0; i < 7; i++) {
  let row = ""; 
  for (let j = 0; j < 7; j++) {
    if ((j==4&&j<=5)||(i==0||i-j==5)) {
      row += "*"; 
    } else {
      row += " ";
    }
  }
  console.log(row); 
}
console.log("End.....");

// S pattern
let n1=7
for (let i = 0; i < n1; i++) {
  let row = ""; 
  for (let j = 0; j < n1; j++) {
    if ( (i==0&&j>0&&j<n1-1)||(i==(n1-1)/2&&j>0&&j<n1-1)||(i==n1-1&&j>0&&j<n1-1)||(i>0&&i<(n1-1)/2&&j==0)||(i>(n1-1)/2&&i<6&&j==n1-1)){
      row += "* "; 
    } else {
      row += "  ";
    }

  }
  console.log(row); 
  
}
console.log("Window Pattern.............");
//Special Pattern

let n=21
let h=Math.floor(n/2)
for (let i = 0; i < n; i++) {
  let row = ""; 
  for (let j = 0; j < n ;j++) {
    if ((i==0||i==n-1)||(j==0||j==n-1)||(j==h||i==h)||(i==j||i+j==n-1)||(i+j==h)||(i+j==n+h-1)||(j-i==h)||(i-j==h)){
      row += "* "; 
    } else {
      row += "  ";
    }
  }
  console.log(row); 
  
}

console.log("Swatik....");

for (let i = 0; i < 15; i++) {
  let row = ""; 
  for (let j = 0; j < 15; j++) {
    if ( (j==7||i==7)||(i==0&&j>7)||(j==14&&i>=8)||(i==14&&j<7)||(j==0&&i<8)||(i==3&&j==3)||(i==3&&j==10)||(i==10&&j==3)||(i==10&&j==10)){
      row += "* "; 
    } else {
      row += "  ";
    }
  }
  console.log(row); 
  
}
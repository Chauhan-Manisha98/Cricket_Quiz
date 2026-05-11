const cricketQuiz = [
  {
    question: "Who has scored the most runs in Test cricket?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Jacques Kallis", "Rahul Dravid"],
    answer: "Sachin Tendulkar"
  },
  {
    question: "Which country won the first ever Cricket World Cup in 1975?",
    options: ["India", "Australia", "West Indies", "England"],
    answer: "West Indies"
  },
  {
    question: "What is the maximum number of players on a cricket fielding team?",
    options: ["11", "10", "12", "9"],
    answer: "11"
  },
  {
    question: "Who is known as the 'Rawalpindi Express'?",
    options: ["Wasim Akram", "Shoaib Akhtar", "Waqar Younis", "Imran Khan"],
    answer: "Shoaib Akhtar"
  },
  {
    question: "Which player has taken the most wickets in ODIs?",
    options: ["Glenn McGrath", "Muttiah Muralitharan", "Anil Kumble", "Shane Warne"],
    answer: "Muttiah Muralitharan"
  },
  {
    question: "What does LBW stand for in cricket?",
    options: ["Leg By Wicket", "Leg Before Wicket", "Long Ball Wide", "Leg Ball Wicket"],
    answer: "Leg Before Wicket"
  },
  {
    question: "Who was the first Indian to score a triple century in Test cricket?",
    options: ["Sunil Gavaskar", "Rahul Dravid", "Virender Sehwag", "Sachin Tendulkar"],
    answer: "Virender Sehwag"
  },
  {
    question: "Which team won the ICC T20 World Cup 2022?",
    options: ["India", "England", "Australia", "Pakistan"],
    answer: "England"
  },
  {
    question: "Who hit six sixes in an over in T20 World Cup?",
    options: ["Yuvraj Singh", "Chris Gayle", "MS Dhoni", "AB de Villiers"],
    answer: "Yuvraj Singh"
  },
  {
    question: "What is the name of the cricket stadium in Melbourne?",
    options: ["SCG", "MCG", "Eden Gardens", "WACA"],
    answer: "MCG"
  },
  {
    question: "Which bowler has the most hat-tricks in ODIs?",
    options: ["Lasith Malinga", "Brett Lee", "Waqar Younis", "Chaminda Vaas"],
    answer: "Lasith Malinga"
  },
  {
    question: "Who is the captain of the Indian cricket team in 2024 (ODI)?",
    options: ["Rohit Sharma", "Virat Kohli", "Hardik Pandya", "KL Rahul"],
    answer: "Rohit Sharma"
  },
  {
    question: "Which cricket format lasts 5 days?",
    options: ["T20", "ODI", "Test", "IPL"],
    answer: "Test"
  },
  {
    question: "Which Indian has taken a double hat-trick in T20s?",
    options: ["Jasprit Bumrah", "Bhuvneshwar Kumar", "Deepak Chahar", "Ravi Bishnoi"],
    answer: "Deepak Chahar"
  },
  {
    question: "Where is Eden Gardens located?",
    options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
    answer: "Kolkata"
  },
  {
    question: "Which country is known as the Proteas?",
    options: ["Australia", "New Zealand", "South Africa", "England"],
    answer: "South Africa"
  },
  {
    question: "Who was the man of the match in 2011 World Cup Final?",
    options: ["MS Dhoni", "Gautam Gambhir", "Yuvraj Singh", "Zaheer Khan"],
    answer: "MS Dhoni"
  },
  {
    question: "What is the color of the ball used in T20 matches?",
    options: ["Red", "White", "Pink", "Yellow"],
    answer: "White"
  },
  {
    question: "Who is known as the 'Wall' of Indian cricket?",
    options: ["Virat Kohli", "Rahul Dravid", "Anil Kumble", "Kapil Dev"],
    answer: "Rahul Dravid"
  },
  {
    question: "Who won the Orange Cap in IPL 2023?",
    options: ["Shubman Gill", "Virat Kohli", "Faf du Plessis", "David Warner"],
    answer: "Shubman Gill"
  }
];

const answer =[];


function RandomQuestion(){

//     const data = new Set();
    
//     while(data.size!=5){
//     const index= Math.floor(Math.random()*20);
//     data.add(cricketQuiz[index]);

//    // return [...data];
//     }
//      return [...data];

//OPTIMIZE WAY BY SORT() METHOD
//aadhe negative aadhe positive by -0.5
//i do not want ascending or descending

// cricketQuiz.sort(()=> Math.random()-0.5);

// return cricketQuiz.slice(0,5);

//fisher algorithms is most optimize way do by own 

const arr =[];
let length = cricketQuiz.length;

for(let i=0; i<5; i++){
    const index= Math.floor(Math.random()*length);
    arr.push(cricketQuiz[index]);

    //swap
    [cricketQuiz[index],cricketQuiz[length-1]] = [cricketQuiz[length-1], cricketQuiz[index]]
    length--;
}
   return arr;
}

//Select the form and insert all the elements

const form = document.querySelector('form');

//create element
const problem = RandomQuestion();

const original_answer ={//q1: "sachin Tendulkar"
// key value pair mein store karna
}
/* <div>
    <p></p>
    <label>
        <input>
        <text Node>
    </label>
</div> */

problem.forEach((obj, index)=>{
  
const div_element= document.createElement('div');
div_element.className = 'question';
original_answer[`q${index+1}`] = obj.answer;

const para = document.createElement('p');
para.innerHTML = `${index+1}. ${obj['question']}`;

div_element.appendChild(para)


//create options
obj['options'].forEach((values)=>{

const label = document.createElement('label');
const input = document.createElement('input');
input.type = "radio";
input.name = `q${index + 1}`;
//options: ["Shubman Gill", "Virat Kohli", "Faf du Plessis", "David Warner"]
input.value = values;
  
label.appendChild(input);
label.appendChild(document.createTextNode(values));

div_element.appendChild(label);
div_element.appendChild(document.createElement('br'));
})

form.appendChild(div_element);

})

//<button type="submit" class="submit-btn">Submit</button>
const button = document.createElement('button');
button.type = 'submit';
button.className = 'submit-btn';
button.textContent = 'Submit';


form.appendChild(button);

//Check the Submitted Form

form.addEventListener('submit', (event)=>{
    event.preventDefault();

    const data = new FormData(form);

    //const answer=  Array.from (data.values());
    let result = 0;

    for(let[keys,values] of data.entries()){
       if(values=== original_answer[keys])
        result ++;
    }

    
    const out =document.getElementById('out');
    out.innerText = `${result } out of 5 is correct`;



    form.reset();






})



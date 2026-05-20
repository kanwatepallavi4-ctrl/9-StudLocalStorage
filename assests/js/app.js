// let stdArr =  [ 
//         { 
//             fname:'Pallavi',
//             lname:'kanwate',
//             email:'kanwate4@gmail.com',
//             contact:8830037235,
//             stdId:'asdf-8830-333'
//         },

//         { 
//             fname:'Pallavi',
//             lname:'Kanwate',
//             email:'kanwate4@gmail.com',
//             contact:8830037235,
//             stdId:'asdf-8830-333'
//         }, 
//         { 
//             fname:'Pallavi',
//             lname:'Kanwate',
//             email:'kanwate4@gmail.com',
//             contact:8830037235,
//             stdId:'asdf-8830-333'
//         }
// ];
// localStorage.setItem('stdArr', JSON.stringify(stdArr));

const stdcontainer= document.getElementById('stdcontainer');
const stdForm= document.getElementById('stdForm');
const fnameControl= document.getElementById('fname');
const lnamecontrol= document.getElementById('lname');
const emailcontrol= document.getElementById('email');
const contactcontrol= document.getElementById('contact');
const addstd= document.getElementById('addstd');
const updatestd= document.getElementById('Updatestd')

let stdArr = [];
stdArr = JSON.parse(localStorage.getItem('stdArr'));
 
function template(arr){ 
     let res= ` ` ;
     arr.forEach((ele, i)=> { 
                 res +=`<tr id='${ele.stdId}'>
                         <td>${i+1}</td>
                         <td>${ele.fname} ${ele.lname}</td>
                         <td>${ele.email}</td>
                         <td>${ele.contact}</td>
                         <td><i onclick="onEdit(this)"  class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                         <td><i onclick="onRemove(this)"  class="fa-solid fa-trash fa-2x text-danger"></i></td>
                       </tr>`
     });
     stdcontainer.innerHTML= res;
  }
  template(stdArr);

  function onSubmit(eve){
    eve.preventDefault();

    let newobj ={
        fname: fnameControl.value,
        lname: lnamecontrol.value,
        email: emailcontrol.value,
        contact: contactcontrol.value,
        stdId:Date.now() .toString()
    }
    stdArr.push(newobj);
    localStorage.setItem('stdArr', JSON.stringify(stdArr));
    let tr =document.createElement('tr');
    tr.id = newobj.stdId ;
    tr.innerHTML = ` <td>${stdArr.length}</td>
                     <td>${newobj.fname} ${newobj.lname}</td>
                     
                     <td>${newobj.email}</td>
                     <td>${newobj.contact}</td>
                     <td> <i onclick="onEdit(this)"class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                     <td> <i onclick="onRemove(this)"class="fa-solid fa-trash fa-2x text-danger"></i></td>
`
stdcontainer.append(tr);

}

function onRemove(ele){ 
    let remove =ele.closest('tr').id; //traversing method
    let getindex =stdArr.findIndex(ele=>ele.stdId===remove); 
     let getcon = confirm('you want to delete')
  
  if(getcon){
      stdArr.splice(getindex,1)
      localStorage.setItem('stdArr', JSON.stringify(stdArr));
       ele.closest('tr').remove();
  }


let alltr = [...document.querySelectorAll('#stdContainer tr')]
    alltr.forEach((ele,i)=>ele.firstElementChild.innerText=i+1);

}

function onEdit(ele) { 

   editId= ele.closest('tr').id;  
  localStorage.setItem('EditId',JSON.stringify(editId))
   let editObj = stdArr.find(ele=>ele.stdId===editId);

   
// to pathch data on the form control this code 
  fnameControl.value = editObj.fname;
  lnamecontrol.value = editObj.lname; 
  emailcontrol.value = editObj.email; 
  contactcontrol.value = editObj.contact;

   

  addstd.classList.add('d-none');   
  updatestd.classList.remove('d-none');  

}



function onUpdate(){ 
   let Updated_id =JSON.parse(localStorage.getItem('EditId')); 
 
   let updateObj = { 
          fname:fnameControl.value,
          lname:lnamecontrol.value,
          email:emailcontrol.value,
          contact:contactcontrol.value,
           stdId:Updated_id
        }; 

   let getIndex=stdArr.findIndex(s=>s.stdId===Updated_id);


    stdArr[getIndex] =  updateObj;


    localStorage.setItem('stdArr',JSON.stringify(stdArr));


  
 let tr= document.getElementById(Updated_id).children;
   
    tr[1].innerText= `${updateObj.fname} ${updateObj.lname}`
    tr[2].innerText = updateObj.email;
    tr[3].innerText = updateObj.contact;


  addstd.classList.remove('d-none'); 
  updatestd.classList.add('d-none'); 

  stdForm.reset();

}


  stdForm.addEventListener('submit', onSubmit);
  updatestd.addEventListener('click', onUpdate);


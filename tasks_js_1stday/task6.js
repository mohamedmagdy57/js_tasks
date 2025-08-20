alert("This is Who am i game ")
let fly = prompt("Do you fly yes/no").toLowerCase()

if(fly == 'yes'){
    let wild = prompt("Are you Wild yes/no ?").toLowerCase()
    if(wild == 'yes'){
        document.write("<h1>"+"You are Eagle"+"</h1>")
    }
    else if(wild == 'no'){
     document.write("<h1>"+"You are Parrot"+"</h1>")
    }
    else{
      document.write("<h1>"+"Please enter a valid answer"+"</h1>")
    }
}
else if(fly == 'no'){
    let sea = prompt("Do you live under sea yes/no ?").toLowerCase()
    if(sea == 'yes'){
        let wild2 = prompt("Are you Wild ? yes/no ").toLowerCase()
        if(wild2 == 'yes'){
        document.write("<h1>"+"You are Shark"+"</h1>")
        }
        else if(wild2 == 'no'){
         document.write("<h1>"+"You are Dolphin"+"</h1>")
        }
        else{
      document.write("<h1>"+"Please enter a valid answer"+"</h1>")
    }
    }
    else if(sea == 'no'){
    let wild2 = prompt("Are you Wild ? yes/no ").toLowerCase()
    if(wild2 == 'yes'){
        document.write("<h1>"+"You are Lion "+"</h1>")
    }
    else if(wild2 == 'no'){
         document.write("<h1>"+"You are cat "+"</h1>")
        }
        else{
      document.write("<h1>"+"Please enter a valid answer"+"</h1>")
    }
}
else{
   document.write("<h1>"+"Please enter a valid answer"+"</h1>")
}
}

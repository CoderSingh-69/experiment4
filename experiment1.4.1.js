const readline=require('readline');

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let employees=[];

function menu(){
    console.log("\n 1.ADD 2.List 3.Remove 4.Exit");

    rl.question("Choose:", function(choice){
        if(choice==1) addemployee();
        else if(choice==2) listemployee();
        else if(choice==3) removeemployee()
        else if(choice==4) updateinfo();
        else rl.close;
    });
}

function addemployee(){
    rl.question("Name: ",function(name){
        rl.question("position:",function(position){
            let emp={
                    name: name,
                    position:position
                };
                employees.push(emp);
                console.log("Added!");
                menu();
            });
        });
    }
    function listemployee(){
        console.log(employees);
        menu();
    }
    function removeemployee(){
        rl.question("Enter the name you want to remove:",function(remove){
            employees.pop(remove);
             console.log("removed!");
              menu();
        })
    }
    function update
    menu();
    
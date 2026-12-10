class Company {
    departments = {};

    addEmployee(name, salary, position, department){
        if ([name, salary, position, department].some(v => v === '' || v == null) || salary < 0) {
               throw new Error("Invalid input!");
}
{
        }

        let employee = {name, salary, position};
        if(!this.departments.hasOwnProperty(department)){
            this.departments[department] = [];
        }
            this.departments[department].push(employee);
            return `New employee is hired. Name: ${name}. Position: ${position}`
        
    }
    bestDepartment(){
        let bestEvgSalery = 0;
        let bestDepartment = '';
        let depArray = Object.entries(this.departments)

        for(let row of depArray){
            let emploies = row[1];
            let salary = 0;

            for(let employee of emploies){
                salary += employee.salary;
            }
            if ((salary / emploies.length) > bestEvgSalery){
                bestEvgSalery = (salary / emploies.length).toFixed(2);
                bestDepartment = Object.values(row);
            } 
        }
        let sorted = bestDepartment[1].sort((a, b) => b.salary - a.salary || a.name.localeCompare(b.name));
        let result = `Best Department is: ${bestDepartment[0]}\n`
        result += `Average salary: ${bestEvgSalery}\n`
        sorted.forEach((el) => result += `${el.name} ${el.salary} ${el.position}\n`)

        return result.trim();
    }
}


let c = new Company();
c.addEmployee("Stanimir", 2000, "engineer", "Construction");
c.addEmployee("Pesho", 1500, "electrical engineer", "Construction");
c.addEmployee("Slavi", 500, "dyer", "Construction");
c.addEmployee("Stan", 2000, "architect", "Construction");
c.addEmployee("Stanimir", 1200, "digital marketing manager", "Marketing");
c.addEmployee("Pesho", 1000, "graphical designer", "Marketing");
c.addEmployee("Gosho", 1350, "HR", "Human resources");
c.bestDepartment();




function autoCompany(arr){
    let register = new Map();
    for(let row of arr){
        let [carBrand, carModel, producedCar] = row.split(' | ');
        let count = Number(producedCar);

        if(!register.has(carBrand)){
            register.set(carBrand, new Map());
        }

        let models = register.get(carBrand);
        if(!models.has(carModel)){
            models.set(carModel, 0)
        }
        models.set(carModel, models.get(carModel) + count);

    }
    for (let [brand, models] of register){
        console.log(brand);
        for(let [model, count] of models){
            console.log(`###${model} -> ${count}`)
        }
    }
}


autoCompany(['Audi | Q7 | 1000',
'Audi | Q6 | 100',
'BMW | X5 | 1000',
'BMW | X6 | 100',
'Citroen | C4 | 123',
'Volga | GAZ-24 | 1000000',
'Lada | Niva | 1000000',
'Lada | Jigula | 1000000',
'Citroen | C4 | 22',
'Citroen | C5 | 10']
)
function juiceFlavor(arr){
    let bottles = {};
    let juices = {};
    for(let row of arr){
  
        const lane = row.split(' => ');
        const juiceName = lane[0];
        const quontity = lane[1];
        const juiceQuontity = Number(quontity);
        if(!juices.hasOwnProperty(juiceName)){
            juices[juiceName] = 0;
        }
        juices[juiceName] += juiceQuontity;
        if(juices[juiceName] >=  1000){
            let bottlesCount  = Math.floor(juices[juiceName]/ 1000);
            juices[juiceName] -= bottlesCount * 1000;

            if (!bottles.hasOwnProperty(juiceName)){
            bottles[juiceName] = 0;
        }
        bottles[juiceName] += bottlesCount;
        }
        
        
    }
    let result = Object.entries(bottles);
    for(let lane of result){
        console.log(`${lane[0]} => ${lane[1]}`)

    }
}

juiceFlavor(
    ['Orange => 2000',
'Peach => 1432',
'Banana => 450',
'Peach => 600',
'Strawberry => 549']

)

juiceFlavor(
    ['Kiwi => 234',
'Pear => 2345',
'Watermelon => 3456',
'Kiwi => 4567',
'Pear => 5678',
'Watermelon => 6789']

)
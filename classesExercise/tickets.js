function getTickets(arr, criteria){
    let result = [];

    class Ticket {
        constructor(destination, price, status){
            this.destination = destination;
            this.price = price;
            this.status = status;
        }

        static sortTicket(arr, criteria){
            if(criteria === 'price'){
                return arr.sort((a, b) => a[criteria] - b[criteria])
            }else 
                return arr.sort((a, b) => a[criteria].localeCompare(b[criteria]))
        }
    }

    
    for (let lane of arr){
        let destinationName = lane.split('|')[0]; 
        let priceRef = lane.split('|')[1]; 
        let price = Number(priceRef);
        let status = lane.split('|')[2];

        result.push(new Ticket(destinationName, Number(price), status));
    
    }
    
    return Ticket.sortTicket(result, criteria);
}


console.log(getTickets(
    ['Philadelphia|94.20|available',
 'New York City|95.99|available',
 'New York City|95.99|sold',
 'Boston|126.20|departed'],
'destination'

))

console.log(getTickets(
    ['Philadelphia|94.20|available',
 'New York City|95.99|available',
 'New York City|95.99|sold',
 'Boston|126.20|departed'],
'status'

))
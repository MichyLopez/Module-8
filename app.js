let data = [
    {
        name: 'Michelynne',
        age: '20',
        position: 'Team Leader'
    },
    {
        name: 'Shae',
        age: '20',
        position: 'Manager'
    },
    {
        name: 'Savannah',
        age: '22',
        position: 'General Manager'
    },
    {
        name: 'Xavier',
        age: '21',
        position: 'Team Leader'
    },
    {
        name: 'David',
        age: '30',
        position: 'Area Manager'
    },
    {
        name: 'Fabian',
        age: '19',
        position: 'Server'
    }
];

const info = document.querySelector('#info');

let details = data.map(function(item) {
    return '<div>' + item.name + ' ' + 'is' + ' ' + item.age + ' years old, and the  ' + item.position + '.' + '</div>';
    
});

info.innerHTML = details.join('\n');
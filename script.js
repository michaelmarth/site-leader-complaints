// Complaint Generator for Site Leader Lukas

const complaints = [
    "The doors are not working properly",
    "The doors are stuck open",
    "The badge system is completely offline",
    "The ventilation system is broken",
    "The toilets are not flushing",
    "The coffee machine is out of order",
    "The elevator has been stuck on the 3rd floor for an hour",
    "The air conditioning is blowing hot air",
    "The heater is not working and it's freezing",
    "The printer is jammed again",
    "The WiFi is down in the conference room",
    "The lights in the parking garage are flickering",
    "The water cooler is leaking all over the floor",
    "The security cameras are showing a blank screen",
    "The fire alarm keeps going off randomly",
    "The automatic doors are opening and closing non-stop",
    "The intercom system is making a loud buzzing noise",
    "The kitchen sink is completely clogged",
    "The refrigerator in the break room smells terrible",
    "The motion sensors in the hallway aren't detecting movement",
    "The loading dock door won't close",
    "The thermostat is stuck at 85 degrees",
    "The bathroom lights turn off while people are inside",
    "The vending machine ate someone's money again",
    "The emergency exit sign is flickering and might go out",
    "The conference room projector won't turn on",
    "The phone system is dropping all incoming calls",
    "The shredder is making grinding noises",
    "The soap dispensers in all bathrooms are empty",
    "The window blinds in the office are stuck open",
    "The delivery entrance intercom is broken",
    "The time clock system is not recording entries",
    "The employee entrance turnstile is spinning freely",
    "The backup generator won't start during testing",
    "The water pressure is extremely low on the 2nd floor",
    "The ceiling tiles are falling in the east wing",
    "The carpet in the lobby is coming up at the edges",
    "The sliding glass doors are covered in smudges",
    "The trash compactor is jammed and overflowing",
    "The landscape sprinklers are running during business hours",
    "The loading bay lights are all burned out",
    "The microwave in the break room is sparking",
    "The ice maker has been broken for three days",
    "The reception desk phone line has static",
    "The copier is printing everything sideways",
    "The stairwell door won't stay closed",
    "The hand dryers in the restrooms are out of order",
    "The security badge reader is rejecting all cards",
    "The supply closet door lock is broken",
    "The warehouse fans are making terrible grinding sounds",
    "The fire extinguisher inspection tags are expired",
    "The outdoor lights didn't turn on at dusk",
    "The conference room chairs are all wobbly",
    "The network is running extremely slow",
    "The mailroom scale is showing incorrect weights",
    "The floor polisher is leaving streaks everywhere",
    "The roof is leaking in the storage area",
    "The parking lot gate arm is stuck in the up position",
    "The basement is flooding after yesterday's rain",
    "The server room is overheating",
    "The drinking fountains are barely dribbling water",
    "The emergency lighting system failed the monthly test",
    "The reception area TV is showing no signal",
    "The document scanner keeps jamming",
    "The pneumatic tubes are not working",
    "The loading dock leveler is stuck",
    "The exhaust fans in the lab are not running",
    "The whiteboard markers in all rooms are dried out",
    "The wall clock in the cafeteria stopped working",
    "The staff lounge door code has stopped working",
    "The fax machine is printing blank pages",
    "The window in the manager's office won't close",
    "The overhead paging system is full of static",
    "The paper towel dispensers are all jammed",
    "The lobby directory board has several burnt-out letters",
    "The recycling bins haven't been emptied in weeks",
    "The temperature in the cold storage room is rising",
    "The forklift battery charger is not working",
    "The safety goggles dispenser is empty",
    "The hand sanitizer stations are all dried up",
    "The label maker is out of tape and won't print",
    "The pneumatic lifts in the garage are leaking oil",
    "The mop sink faucet is spraying water everywhere",
    "The alarm panel is beeping with a low battery warning",
    "The loading dock's weather seal is torn and letting in rain",
    "The supply elevator makes concerning clanging sounds",
    "The bike rack is completely full and people are chaining bikes to trees",
    "The courtyard benches are all covered in bird droppings",
    "The front entrance mat is bunched up and creating a trip hazard",
    "The storage room temperature alarm keeps triggering",
    "The external signs are missing several light bulbs",
    "The breakroom TV remote is missing all its batteries",
    "The safety shower in the lab is dripping constantly",
    "The office plants haven't been watered in forever and are dying",
    "The suggestion box is overflowing and hasn't been emptied",
    "The tool checkout system tablet has a cracked screen",
    "The warehouse scale needs recalibration",
    "The noise level from construction next door is unbearable",
    "The outdoor smoking area ashtrays are overflowing",
    "The visitor parking signs have all faded and are unreadable"
];

let complaintCount = 0;
let lastComplaintIndex = -1;

const generateBtn = document.getElementById('generate-btn');
const complaintText = document.getElementById('complaint-text');
const complaintCountDisplay = document.getElementById('complaint-count');
const complaintCard = document.querySelector('.complaint-card');

function getRandomComplaint() {
    let randomIndex;
    // Avoid showing the same complaint twice in a row
    do {
        randomIndex = Math.floor(Math.random() * complaints.length);
    } while (randomIndex === lastComplaintIndex && complaints.length > 1);
    
    lastComplaintIndex = randomIndex;
    return complaints[randomIndex];
}

function displayComplaint() {
    const complaint = getRandomComplaint();
    complaintCount++;
    
    // Add animation effect
    complaintCard.classList.remove('active');
    
    // Small delay to reset animation
    setTimeout(() => {
        complaintText.textContent = complaint;
        complaintCountDisplay.textContent = complaintCount;
        complaintCard.classList.add('active');
    }, 50);
}

// Event listener
generateBtn.addEventListener('click', displayComplaint);

// Optional: Generate first complaint on page load after a short delay
window.addEventListener('load', () => {
    setTimeout(() => {
        displayComplaint();
    }, 500);
});


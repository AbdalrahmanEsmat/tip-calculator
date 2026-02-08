const bill = document.getElementById('bill');
const numOfPeople = document.getElementById('num-of-people');
const percentage = document.querySelectorAll('.percentage');
const customPercentage = document.querySelector('.custom-percentage');
const resetBtn = document.getElementById('reset-btn');
const tipAmountPerson = document.getElementById('tip-amount-person');
const totalAmountPerson = document.getElementById('total-amount-person');

const calculateTip = (e) => {
  if (bill.value <= 0) {
    bill.parentElement.parentElement.classList.add('error-state');
  }
  if (numOfPeople.value <= 0) {
    numOfPeople.parentElement.parentElement.classList.add('error-state');
  } else {
    bill.parentElement.parentElement.classList.remove('error-state');
    numOfPeople.parentElement.parentElement.classList.remove('error-state');

    const tipAmount = (e.target.value / 100) * +bill.value;
    const tipAmountPerPerson = tipAmount / +numOfPeople.value;
    const TotalAmountPerPerson = (tipAmount + +bill.value) / +numOfPeople.value;

    tipAmountPerson.innerText = `$${tipAmountPerPerson.toFixed(2)}`;
    totalAmountPerson.innerText = `$${TotalAmountPerPerson.toFixed(2)}`;
  }
};

const reset = () => {
  bill.value = 0;
  numOfPeople.value = 0;
  customPercentage.value = 0;
  tipAmountPerson.innerText = '$0.00';
  totalAmountPerson.innerText = '$0.00';
};

customPercentage.addEventListener('input', calculateTip);
percentage.forEach((per) => {
  per.addEventListener('click', calculateTip);
});

resetBtn.addEventListener('click', reset);

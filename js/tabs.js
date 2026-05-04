// select all tab buttons and content
const tabButtons = document.querySelectorAll(".eventsTab");
const tabContents = document.querySelectorAll(".eventsItem");

// loop through each tab button and add click even listener
tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    //remove active state from tabs & content
    clearActiveTabs();
    clearActiveContents();

    //add active class to the clicked tab
    button.classList.add("active");

    //get the corresponding content by matching the button's id
    const correspondingContent = document.querySelector(`#${button.id}-detail`);
    if (correspondingContent) {
      correspondingContent.classList.add("active");
    }
  });
});

//remove active class from all tab buttons
function clearActiveTabs() {
  tabButtons.forEach((button) => {
    button.classList.remove("active");
  });
}

//remove active class from all tab contents
function clearActiveContents() {
  tabContents.forEach((content) => {
    content.classList.remove("active");
  });
}

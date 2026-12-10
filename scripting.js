

var MainCanvas = document.getElementById("main_canvas")

var MainContext = MainCanvas.getContext("2d")

MainContext.canvas.width = window.innerWidth-25
MainContext.canvas.height = window.innerHeight-25


function PlaceText(text)
{
    MainContext.fillStyle = "white"
    MainContext.font = "20px comic-sans"
    MainContext.fillText(text, 25, 25)
}



var UpdateHelper = setTimeout(MainUpdate, 16.6)

function MainUpdate()
{

    clearTimeout(UpdateHelper)


    // do anything here
    PlaceText("dfgf")
    // this gets called 60 times a second


    UpdateHelper = setTimeout(MainUpdate, 16.6)


}
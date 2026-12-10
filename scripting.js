

var MainCanvas = document.getElementById("main_canvas")

var MainContext = MainCanvas.getContext("2d")

MainContext.canvas.width = window.innerWidth
MainContext.canvas.height = window.innerHeight

var UpdateHelper = setTimeout(MainUpdate, 16.6)

function MainUpdate()
{

    clearTimeout(UpdateHelper)


    // do anything here
    // this gets called 60 times a second


    UpdateHelper = setTimeout(MainUpdate, 16.6)


}
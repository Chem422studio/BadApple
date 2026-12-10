



var UpdateHelper = setTimeout(MainUpdate, 16.6)

function MainUpdate()
{

    clearTimeout(UpdateHelper)


    // do anything here
    // this gets called 60 times a second


    UpdateHelper = setTimeout(MainUpdate, 16.6)


}
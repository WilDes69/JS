const canvas = new fabric.Canvas('canvas', {
    width : 500, height : 500,
    backgroundColor:'rgba(255, 255, 255, 0.1)'
});

let file = document.getElementById('file');
file.addEventListener('change', function(){
    let img = file.files[0]
    if(!img){
        return
    }
    let reader = new FileReader()
    reader.onload = function(e){
        let data = reader.result
        fabric.Image.fromURL(data, function(img){
            canvas.add(img);
            if(img.width>canvas.width){
                img.scaleToWidth(canvas.width);
            }
        })
        console.log(data);
    
        
    }
    reader.readAsDataURL(img);
})

let addTEXT = document.getElementById('addtext');
let addCOLOR = document.getElementById('color');
let save =  document.getElementById('save');
let areatext = document.getElementById('text')
addTEXT.addEventListener('click', function(){
    let _text = new fabric.Text(areatext.value, {
        left: 100,
        top: 100,
        fontSize: 20,
        fill: addCOLOR.value
    }


)
    canvas.add(_text);
})

window.addEventListener('keydown', function(e){
    if(e.key=="Delete"){
        canvas.remove(canvas.getActiveObject())
    }
})

save.addEventListener('click', function(){
   
    let data = canvas.toDataURL();
    let link = document.createElement('a');
    link.href = data;
    link.download = 'image.png';
    link.click(); 
    console.log(data);
})
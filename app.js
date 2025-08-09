//Creates CodeMirror instance
var initialValueHTML = '<h1>Hello World!</h1>';
var initialValueCSS = 'body {color: red;}';
var initialValueJS = 'console.log("Hello world");';

const namespace = "joevoi_online_editor_";

var keyHTML = namespace + "valueHTML";
var keyCSS = namespace + "valueCSS";
var keyJS = namespace + "valueJS";


var storedValueHTML = initialValueHTML;
if (localStorage.getItem(keyHTML)!=null){
   storedValueHTML = JSON.parse(localStorage.getItem(keyHTML));
} 

var storedValueCSS = initialValueCSS;
if (localStorage.getItem(keyCSS)!=null){
   storedValueCSS = JSON.parse(localStorage.getItem(keyCSS));
}

var storedValueJS = initialValueJS;
if (localStorage.getItem(keyJS)!=null){
  storedValueJS = JSON.parse(localStorage.getItem(keyJS));
}


// set iframe
// - Append HTML
const liveRoom = document.getElementById('liveRoom');
liveRoom.contentWindow.document.body.innerHTML = storedValueHTML;

// - Append CSS
const style = document.createElement('style');
style.setAttribute('id', 'style');
style.innerHTML = storedValueCSS;
liveRoom.contentWindow.document.head.appendChild(style);

// - Append JS
const script = document.createElement('script');
script.innerHTML = storedValueJS;
liveRoom.contentWindow.document.head.appendChild(script);

// set editors
const editorHTML = CodeMirror(document.getElementById("html"), {
  mode: 'text/html',
  value: storedValueHTML,
  lineNumbers: true,
  autoCloseTags: true,
  autoCloseBrackes: true,
  theme: 'panda-syntax',
})

const editorCSS = CodeMirror(document.getElementById("css"), {
  mode: 'text/css',
  value: storedValueCSS,
  lineNumbers: true,
  autoCloseTags: true,
  autoCloseBrackes: true,
  theme: 'panda-syntax',
})

const editorJS = CodeMirror(document.getElementById("js"), {
  mode: 'text/javascript',
  value: storedValueJS,
  lineNumbers: true,
  autoCloseTags: true,
  autoCloseBrackes: true,
  theme: 'panda-syntax',
})


$(document).ready(function(){
  var setValueHTML = function(valueHTML){
    liveRoom.contentWindow.document.body.innerHTML = valueHTML;
  }

  var setValueCSS = function(valueCSS){
    style.innerHTML = valueCSS;
    liveRoom.contentWindow.document.head.appendChild(style);
  }

  var setValueJS = function(valueJS){
    script.innerHTML = valueJS;
    liveRoom.contentWindow.document.head.appendChild(script);
  }

  function download(filename, text) {
    var element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', filename);
  
    element.style.display = 'none';
    document.body.appendChild(element);
  
    element.click();
  
    document.body.removeChild(element);
  }

  $('#save').click(function(){
    let valueHTML = JSON.stringify(editorHTML.getValue());
    let valueCSS = JSON.stringify(editorCSS.getValue());
    let valueJS = JSON.stringify(editorJS.getValue());

    localStorage.setItem(keyHTML, valueHTML);
    localStorage.setItem(keyCSS, valueCSS);
    localStorage.setItem(keyJS, valueJS);

    // alert("saved: html=" + valueHTML  + ", css=" + valueCSS + ", js=" + valueJS);
  })

  $('#download').click(function(){
    download("editor.html",editorHTML.getValue());
    download("editor.css",editorCSS.getValue());
    download("editor.js",editorJS.getValue());
  })

  $('#clear').click(function(){
    window.localStorage.removeItem(keyHTML);
    window.localStorage.removeItem(keyCSS);
    window.localStorage.removeItem(keyJS);

    localStorage.setItem(keyHTML, JSON.stringify(initialValueHTML));
    localStorage.setItem(keyCSS, JSON.stringify(initialValueCSS));
    localStorage.setItem(keyJS, JSON.stringify(initialValueJS));

    location.reload();
  })



  CodeMirror.on(editorHTML, 'change', function () {
    let valueHTML = editorHTML.getValue();
    setValueHTML(valueHTML);
    })
  
  CodeMirror.on(editorCSS, 'change', function () {
    let valueCSS = editorCSS.getValue();
    setValueCSS(valueCSS);
  })
  
  CodeMirror.on(editorJS, 'change', function () {
    let valueJS = editorJS.getValue();
    setValueJS(valueJS);
  })

});











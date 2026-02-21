const http = require('http');
const fs = require("fs");

const server = http.createServer((req, res) => {

    //url.method
    const url = req.url;
    const method = req.method;

    if (url === '/' && method==="GET") {
        fs.readFile('formValues.txt',(err,data) =>{

        let savedData="";
        if(!err && data){
            savedData=data.toString();
        }


        //form
        res.setHeader('Content-Type', 'text/html');

        res.end(
            `<form action="/message" method="POST">
            <label>Name: </label>
            <input type="text" name="username"></input>
            <button type="submit">Add</button>
            </form>

            <h2> Saved Data:</h2>
            <p>${savedData}</p>
            `
        );
    });
    } else {
        if (url === '/message' && method==="POST") {
            //console.log(mesage url hit);
            //res.end("<h1>Hello from message</h1>")

            let body = [];
            req.on("data", (chunk) => {
                body.push(chunk);
            });

            req.on("end", () => {
                let buffer = Buffer.concat(body);

                console.log(buffer);

                let formData = buffer.toString();
                console.log(formData);

                const formValues = formData.split('=')[1];

                fs.writeFile('formValues.txt', formValues, (err) => {
                    res.statusCode = 302 // redirected

                    res.setHeader('Location', '/');
                    res.end();
                });
            });
        }
        else {
            if(req.url==='/read'){

                //read from file
                fs.readFile('formValues.txt',(err,data)=>{
                    console.log(data.toString());
                    res.end(`
                    <h1>${data.toString()}</h1>`);
                })
            }
        }
    }
});

server.listen(3000, () => {
    console.log('Server is running');
})
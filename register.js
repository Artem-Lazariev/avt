const welcome = document.getElementById("welcome")
const about = document.getElementById("about")
const keys = document.getElementById("keys")
const values = document.getElementById("values")
const info = document.getElementById("info")
let p
let reg = false

function register(id_name, password, gen) {
    let id = +id_name
    let pass = +password
    let gen_plus = +gen
    let users = [
        {name: "artem", password: 2502, gen: 1, id: 1, about: "admin", isDev: true},
        {name: "test", password: 2502, gen: 1, id: 2, about: "test", isDev: false},

    ]
    let current_gen = users.filter(function (user) {
        return user.gen === gen_plus
    })
    let current_user = current_gen.find(function (user) {
        return user.id === id
    })


    console.log(current_user)
    if (current_user && current_user.password === pass) {
        if (!reg) {
            console.log("success")
            welcome.innerHTML = "Welcome " + current_user.name
            about.innerHTML = current_user.about
            let c_keys = Object.keys(current_user)
            let c_value = Object.values(current_user)
            keys.innerHTML = c_keys.join(" | ")
            values.innerHTML = c_value.join(" | ")
            reg = true
            if (current_user.isDev === true) {

                for (let i = 0; i < users.length; i++) {
                    let c_keys = Object.keys(users[i])
                    let c_value = Object.values(users[i])
                    c_keys = c_keys.join(" | ")
                    c_value = c_value.join(" | ")
                    p = document.createElement("p")
                    p.innerHTML = c_keys
                    info.append(p)
                    p = document.createElement("p")
                    p.innerHTML = c_value
                    info.append(p)
                }
            }
        }else{
            window.location.href = "index.html"
        }
    } else {

        window.location.href = "index.html"
        welcome.innerHTML = "Wrong password"

    }


}

document.getElementById("submit").onclick = function () {
    register(document.getElementById("name").value, document.getElementById("password").value, document.getElementById("gen").value)
}
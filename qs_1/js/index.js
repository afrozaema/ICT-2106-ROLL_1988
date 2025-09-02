let students =[
    {name:"A",marks:85},
    {name:"A",marks:85},
    {name:"A",marks:85}
    {name:"A",marks:85}
]
let tablebody=document.querySelector("#studentsTable tbody");
students.forEach(student =>{
    let row = <tr>
        <td>$(student.name)</td>
        <td>$(student.mark)</td>
    </tr>
    tablebody.innerHTML += row;
});
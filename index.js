const express= require('express')

const app = express()
app.use(express.json())



   const pets=[
    {
        id:1,name:"Bella",
        type:"Dog",
        age :2,
        breed:"Golden Retriever",
        fun_fact:"Golden Retrievers love swimming!",
        image:"https://cdn-ip.b-cdn.net/wp-content/uploads/2024/05/Moe-M-15-2048x2048.jpg"
    },
    {
        id:2,name:"Milo",
        type:"Cat",
        age :3,
        breed:"Pomeranian",
        fun_fact:"Pomeranians are known for their fluffy coats!",
        image:"https://tse2.mm.bing.net/th/id/OIP.rubqKiZaQzgBNS2JfTTADAHaIG?pid=Api&P=0&h=180"
    },
    {
        id:3,name:"Rock",
        type:"Dog",
        age :2,
        breed:"Pomeranian",
        fun_fact:"Pomeranians are known for their fluffy coats!",
        image:"https://tse4.mm.bing.net/th/id/OIP.sf-9GzshLVm2bpbW8wL39QHaE8?pid=Api&P=0&h=180"
    },
    {
        id:4,name:"Leo",
        type:"Cat",
        age :2,
        breed:"Ragdoll",
        fun_fact:"Ragdolls are known for their gentle temperament!",
        image:"https://tse1.mm.bing.net/th/id/OIP.Lm0Y0E87f9FWrHesbrbQ5QHaGc?pid=Api&P=0&h=180"
    },
    {
        id:5,name:"Pearl",
        type:"Bird",
        age :2,
        breed:"Budgerigar",
        fun_fact:"Budgerigars are social birds that love to chirp!",
        image:"https://tse1.mm.bing.net/th/id/OIP.2SLy29NJNSUxg1tqNPQf9AHaFj?pid=Api&P=0&h=180"
    },
    {
        id:6,name:"Velvet",
        type:"Bird",
        age :2,
        breed:"Cockatiel",
        fun_fact:"Cockatiels are known for their affectionate nature!",
        image:"https://tse2.mm.bing.net/th/id/OIP.dEEYSUi43I4X-vu0hsh2kwHaFC?pid=Api&P=0&h=180"
    }
     
]
app.get('/pets',(request,response)=>{
 

response.json( pets)
})
app.get('/pets/:id',(request,response)=>{
    const petId=request.query.petId;
    const pet=pets.filter((pet)=>pet.id==petId)
    if(pet.length>0){
        response.json({
            status:200,
            message:"Pet found",
            data:pet[0]
        })}else{
            response.json({
                status:404,
                message:"Pet not found"
            })
        }})
        app.post('/adopt',(request,response)=>{
    const petId=request.body.petId;
    const applicant_name=request.body.applicant_name;
    const email=request.body.email;
    const reason=request.body.reason;
    
 const adoption = {
        adoption_id: 4000,
        status: "pending_review",
        message: "Your adoption request has been received!"
    };

    response.json(adoption);
});
app.listen(4000);
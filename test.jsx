useEffect(() => {
  const getData = async () => {
    const users = await axios.get('https://jsonplaceholder.typicode.com/users')
    setUtilisateurs(users.data)
  }
  getData()
}, [])


// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||

fetch('https://jsonplaceholder.typicode.com/users')
  .then((response) => { console.log(response); 
    return response.json() 
  })
  
  .then((users) => { console.log(users); 
    setUtilisateurs(users) 
  })



// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||


const [utilisateurs, setUtilisateurs] = useState([])
useEffect(() => {
  const getData = async (rep) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await response.json()
    setUtilisateurs(users)
  }
  getData()
}, [])


// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||
// |||||||||||||||||||||||||||||||||||||||||||||||||||




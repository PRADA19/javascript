import React from 'react'
import User from '../components/User'
import State from '../hooks/State'
import  Form from'../hooks/Form'

const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <Form/>
      <State/>
      <User name="PRADA" age="19" />
    </div>
  )
}

export default Home

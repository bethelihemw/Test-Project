import IdeaForm from '../features/ideas/IdeaForm';
import IdeaList from '../features/ideas/IdeaList';
import { useState } from 'react';
import { IdeaListProps } from '../features/ideas/IdeaList';

function IdeasPage() {
  const [globalState, setGlobalState] = useState({ list: [] });

  const createIdea= async(req, res)=>{
    const {idea , description} =req.body

    if(!idea){
        res.status(401).json({message:'idea not created'})
    }
    res.status(201).json({message:"creates"})

    const newIdea = new Idea.createIdea()
  }
  const updateIdea= async(req, res)=>{
    const {idea , description} =req.param.id{
        new: true,
        newValidation:true
    }
    

    if(!idea){
        res.status(401).json({message:'idea not created'})
    }
    res.status(201).json({message:"creates"})

    const newIdea = new Idea(
        idea: req.body,
        description:req.body
    )
  }


  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Idea Tracker</h1>
        <p>Capture and browse ideas from the whole team.</p>
      </header>
      <main className="app-main">
        <IdeaForm />
        <IdeaList list={globalState.list} />
      </main>
    </div>
  );
}

export default IdeasPage;

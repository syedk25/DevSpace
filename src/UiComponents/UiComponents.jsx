import React from 'react'
import { Outlet } from 'react-router-dom'

function UiComponents() {
  return (
    <>
      <div>UiComponents</div>
      <Outlet /> 
    </>
  );
}

export default UiComponents
import React, { useState } from 'react';
import { useHistory } from './hooks/useHistory';
import { useForensicAnalysis } from './hooks/useForensicAnalysis';
import Sidebar from './containers/Sidebar';
import MainContent from './containers/MainContent';
import AppLayout from './layouts/AppLayout';
import { HistoryItem } from './types';
  const { history, updateHistory } = useHistory();
  const { isAnalyzing, analysis, agentActivities, handleSearch } = useForensicAnalysis();
  const handleHistoryItemClick = (builderName: string, location: string) => {
    setBuilderInput(builderName);
    setLocationInput(location);
  };
  const onSearch = (e: React.FormEvent) => {
    handleSearch(builderInput, locationInput, (result) => {
        overallScore: result.overallScore,
      updateHistory(newHistoryItem);
    <AppLayout
      sidebar={
        <Sidebar
          history={history}
          onHistoryItemClick={handleHistoryItemClick}
        />
      }
      mainContent={
        <MainContent
          builderInput={builderInput}
          setBuilderInput={setBuilderInput}
          locationInput={locationInput}
          setLocationInput={setLocationInput}
          isAnalyzing={isAnalyzing}
          analysis={analysis}
          agentActivities={agentActivities}
          handleSearch={onSearch}
        />
      }
    />
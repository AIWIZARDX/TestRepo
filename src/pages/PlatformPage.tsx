import React from 'react';
import ModelGarden from '../components/ModelGarden';
import Infrastructure from '../components/Infrastructure';
import IntelligenceEngine from '../components/IntelligenceEngine';

const PlatformPage: React.FC = () => {
    return (
        <div className="pt-20">
            <ModelGarden />
            <Infrastructure />
            <IntelligenceEngine />
        </div>
    );
};

export default PlatformPage;

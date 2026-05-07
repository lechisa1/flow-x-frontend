import React from 'react';
import { useParams } from 'react-router-dom';
import BaseDataHome from './BaseDataHome';
import BaseDataDetail from './BaseDataDetail';

export default function Data() {
  const { baseDataKey } = useParams();

  if (baseDataKey) return <BaseDataDetail baseDataKey={baseDataKey} />;
  return <BaseDataHome />;
}

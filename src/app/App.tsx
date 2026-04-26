import { useUIStore } from '../store/useUIStore';
import { useFormBuilderStore } from '../store/useFormBuilderStore';
import { FormList } from '../features/form-list/FormList';
import { FormBuilder } from '../features/form-builder/FormBuilder';
import { FormPreview } from '../features/form-preview/FormPreview';
import { ToastContainer } from '../shared/components/atoms/Toast';

export default function App() {
  const activeView = useUIStore((s) => s.activeView);
  const form = useFormBuilderStore((s) => s.form);

  const showList = activeView === 'list' || ((activeView === 'builder' || activeView === 'preview') && !form);
  const showBuilder = activeView === 'builder' && !!form;
  const showPreview = activeView === 'preview' && !!form;

  return (
    <>
      {showList && <FormList />}
      {showBuilder && <FormBuilder />}
      {showPreview && <FormPreview />}
      <ToastContainer />
    </>
  );
}

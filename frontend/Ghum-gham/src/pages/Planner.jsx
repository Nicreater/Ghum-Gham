import React, { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MapPin, GripVertical, CalendarDays, Plus } from 'lucide-react';
import useStore from '../store/useStore';

// Mock initial data - in reality this would come from the user's saved locations
const initialSavedPlaces = [
  { id: 'p1', name: 'Poon Hill Viewpoint', category: 'Nature' },
  { id: 'p2', name: 'Swayambhunath', category: 'Culture' },
  { id: 'p3', name: 'Secret Momo Shop', category: 'Food' },
  { id: 'p4', name: 'Trisuli Rafting', category: 'Adventure' },
  { id: 'p5', name: 'Hidden Waterfall', category: 'Hidden Gem' },
];

const SortableItem = (props) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: props.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 mb-2 rounded-lg border ${props.darkMode ? 'bg-dark-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm`}>
      <button {...attributes} {...listeners} className="text-gray-400 hover:text-gray-600 cursor-grab">
        <GripVertical size={18} />
      </button>
      <div className="flex-1">
        <h4 className="font-bold text-sm">{props.place.name}</h4>
        <p className="text-xs text-gray-500">{props.place.category}</p>
      </div>
    </div>
  );
};

export default function Planner() {
  const { darkMode } = useStore();
  const [days, setDays] = useState([
    { id: 'day1', title: 'Day 1: Arrival & Culture', items: [initialSavedPlaces[1], initialSavedPlaces[2]] },
    { id: 'day2', title: 'Day 2: Adventure', items: [initialSavedPlaces[3]] },
  ]);
  const [unassigned, setUnassigned] = useState([initialSavedPlaces[0], initialSavedPlaces[4]]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    // A very simplified generic list reordering logic for this demo
    // In a real app with multiple columns, you'd find which list the item was in
    // and which list it was dropped into, then splice accordingly.
    // For this prototype, we'll assume sorting within the 'unassigned' list only 
    // to demonstrate dnd-kit capabilities without massive state logic.
    const activeIndex = unassigned.findIndex(i => i.id === activeId);
    const overIndex = unassigned.findIndex(i => i.id === overId);

    if (activeIndex !== -1 && overIndex !== -1) {
      setUnassigned((items) => arrayMove(items, activeIndex, overIndex));
    }
  };

  return (
    <div className={`min-h-[calc(100vh-64px)] p-6 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <CalendarDays className="text-primary-500" size={32} />
              Itinerary Planner
            </h1>
            <p className="text-gray-500 mt-2">Drag and drop your saved places to plan your perfect trip.</p>
          </div>
          <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30 flex items-center gap-2">
            <Plus size={18} /> Add Day
          </button>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Unassigned Saved Places */}
            <div className={`col-span-1 rounded-2xl p-4 border ${darkMode ? 'bg-dark-800/50 border-gray-800' : 'bg-gray-100 border-gray-200'}`}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-gray-500" />
                Saved Places
              </h3>
              <SortableContext items={unassigned.map(i => i.id)} strategy={verticalListSortingStrategy}>
                {unassigned.map(place => (
                  <SortableItem key={place.id} id={place.id} place={place} darkMode={darkMode} />
                ))}
              </SortableContext>
            </div>

            {/* Days Itinerary */}
            <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {days.map(day => (
                <div key={day.id} className="glass-panel p-4 rounded-2xl border-t-4 border-t-primary-500">
                  <h3 className="font-bold text-lg mb-4">{day.title}</h3>
                  <div className={`min-h-[150px] rounded-xl p-2 border border-dashed ${darkMode ? 'border-gray-700 bg-dark-800/30' : 'border-gray-300 bg-gray-50'}`}>
                    {day.items.map(place => (
                      <div key={place.id} className={`flex items-center gap-3 p-3 mb-2 rounded-lg border ${darkMode ? 'bg-dark-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm`}>
                        <GripVertical size={18} className="text-gray-300" />
                        <div>
                          <h4 className="font-bold text-sm">{place.name}</h4>
                          <p className="text-xs text-gray-500">{place.category}</p>
                        </div>
                      </div>
                    ))}
                    {day.items.length === 0 && (
                      <p className="text-center text-sm text-gray-400 mt-10">Drag places here</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </DndContext>
      </div>
    </div>
  );
}

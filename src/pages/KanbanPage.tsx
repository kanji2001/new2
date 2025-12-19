import { Box, Typography, Card, alpha, Chip } from '@mui/material';
import { 
  DragDropContext, 
  Droppable, 
  Draggable, 
  DropResult, 
  DroppableProvided, 
  DroppableStateSnapshot,
  DraggableProvided,
  DraggableStateSnapshot 
} from '@hello-pangea/dnd';
import { Task, TaskStatus } from '../types/project';
import { useTasks } from '../context/TaskContext';

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: '#94a3b8' },
  { id: 'in-progress', title: 'In Progress', color: '#06b6d4' },
  { id: 'review', title: 'Review', color: '#f59e0b' },
  { id: 'done', title: 'Done', color: '#10b981' },
];

function KanbanPage() {
  const { tasks, updateTask } = useTasks();

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const sourceStatus = result.source.droppableId as TaskStatus;
    const destStatus = result.destination.droppableId as TaskStatus;
    
    if (sourceStatus === destStatus) return;

    try {
      await updateTask(result.draggableId, { status: destStatus });
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status);
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          pb: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            mb: 1,
            background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Kanban Board
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Drag and drop tasks to update their status
        </Typography>
      </Box>

      {/* Kanban Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 2,
            minHeight: '70vh',
          }}
        >
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.id);
            
            return (
              <Droppable key={column.id} droppableId={column.id}>
                {(provided: DroppableProvided, snapshot: DroppableStateSnapshot) => (
                  <Card
                    elevation={0}
                    sx={{
                      border: '1px solid',
                      borderColor: snapshot.isDraggingOver ? column.color : 'divider',
                      borderRadius: 2,
                      bgcolor: snapshot.isDraggingOver
                        ? alpha(column.color, 0.05)
                        : 'background.paper',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {/* Column Header */}
                    <Box
                      sx={{
                        p: 2,
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        bgcolor: alpha(column.color, 0.08),
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          {column.title}
                        </Typography>
                        <Chip
                          label={columnTasks.length}
                          size="small"
                          sx={{
                            bgcolor: alpha(column.color, 0.2),
                            color: column.color,
                            fontWeight: 700,
                            borderRadius: 1.5,
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Tasks */}
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{
                        p: 2,
                        minHeight: 500,
                      }}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided: DraggableProvided, snapshot: DraggableStateSnapshot) => (
                            <Box
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              sx={{
                                mb: 1.5,
                                opacity: snapshot.isDragging ? 0.8 : 1,
                                transform: snapshot.isDragging ? 'rotate(2deg)' : 'none',
                              }}
                            >
                              <Card
                                elevation={snapshot.isDragging ? 8 : 0}
                                sx={{
                                  border: '1px solid',
                                  borderColor: 'divider',
                                  borderRadius: 1.5,
                                  transition: 'all 0.2s ease',
                                  cursor: 'grab',
                                  '&:active': {
                                    cursor: 'grabbing',
                                  },
                                  '&:hover': {
                                    borderColor: column.color,
                                    boxShadow: `0 4px 12px ${alpha(column.color, 0.15)}`,
                                  },
                                }}
                              >
                                <Box sx={{ p: 2 }}>
                                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                    {task.title}
                                  </Typography>
                                  <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                    <Chip
                                      label={task.priority}
                                      size="small"
                                      color={
                                        task.priority === 'critical'
                                          ? 'error'
                                          : task.priority === 'high'
                                          ? 'warning'
                                          : 'default'
                                      }
                                      sx={{ height: 20, fontSize: '0.7rem', borderRadius: 1 }}
                                    />
                                    {task.labels?.map((label) => (
                                      <Chip
                                        key={label}
                                        label={label}
                                        size="small"
                                        variant="outlined"
                                        sx={{ height: 20, fontSize: '0.7rem', borderRadius: 1 }}
                                      />
                                    ))}
                                  </Box>
                                  <Typography variant="caption" color="text.secondary">
                                    Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Not set'}
                                  </Typography>
                                </Box>
                              </Card>
                            </Box>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </Box>
                  </Card>
                )}
              </Droppable>
            );
          })}
        </Box>
      </DragDropContext>
    </Box>
  );
}

export default KanbanPage;

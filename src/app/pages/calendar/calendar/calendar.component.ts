import {
    AfterViewInit,
    Component,
    ElementRef,
    EventEmitter,
    OnInit,
    ViewChild
} from '@angular/core';
import {Calendar, EventInput} from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { Draggable } from '@fullcalendar/interaction';
import {fromEventPattern} from 'rxjs';

@Component({
    selector: 'app-calendar',
    templateUrl: './calendar.component.html',
    styleUrl: './calendar.component.scss'
})
export class CalendarComponent implements OnInit, AfterViewInit {
    calendar: Calendar;
    dayClicked = new EventEmitter();

    //@ViewChild('calendarDiv') calendarDiv!: ElementRef;

    constructor() {}

    event(eventName) {
        return fromEventPattern(
            (handler) => this.calendar.on(eventName, handler),
            (handler) => this.calendar.off(eventName, handler)
        );
    }

    externalEvents: EventInput[] = [
        { title: '外部任務 A', duration: '01:00' },
        { title: '外部任務 B', duration: '02:00' }
    ];

    ngOnInit(): void {}

    ngAfterViewInit(): void {
        const calendarDiv = document.getElementById('calendarDiv');
        //console.log(calendarDiv);
        this.calendar = new Calendar(calendarDiv, {
            plugins: [dayGridPlugin, interactionPlugin],
            initialView: 'dayGridYear',
            headerToolbar: {
              left: 'prev,next',
              center: 'title',
              right: 'dayGridYear,dayGridMonth,dayGridWeek,dayGridDay' // user can switch between the two
            },
            editable: true, // important for activating event interactions!
            selectable: true, // important for activating date selectability!
            droppable: true,
            events: [
                {
                    title: 'Movie In',
                    start: new Date(2025,8,24, 19, 0),
                    end: new Date(2025,8,26, 22, 0),
                    allDay: false,
                    backgroundColor: '#2388f5'
                }
            ],
            eventDrop: this.handleEventDrop.bind(this),   // handle drag event
            eventReceive: this.handleEventReceive.bind(this), // handle external drop
            

        });
        this.calendar.render();

        let containerEl = document.getElementById('external-events');
        new Draggable(containerEl!, {
          itemSelector: '.fc-external-event',
          eventData: (eventEl) => {
            return {
              title: eventEl.innerText,
              duration: eventEl.getAttribute('data-duration')
            };
          }
        });
        /*
    this.event('dateClick').subscribe((arg) => {
      console.log(arg);
    });*/
    }

       handleEventDrop(info: any) {
        alert(`Event ${info.event.title} moved to ${info.event.start.toISOString()}`);
      }
    
      handleEventReceive(info: any) {
        alert(`External event received: ${info.event.title}`);
        this.calendar.addEvent({
          title: info.event.title,
          start: info.event.start,
          end: info.event.end,
          allDay: false,
          backgroundColor: '#3788d8'
        });
      }

}

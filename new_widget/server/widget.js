var CustomWidget = function () {
    var self = this;

    system = self.system;

    this.sendInfo = function (person_name, settings) {
        $('#send').prop('disabled', true);

        // Отправка собранной информации
        $.post(
            'https://mastervision.su/integration_amentory/bill_widget_lead/post.php',
            {
                // Передаем POST данные$('td[name=tcol1]')
                name: $("input[name='name']").val(),
                surname: $("input[name='surname']").val(),
                secondname: $("input[name='secondname']").val(),
                email: $("input[name='email']").val(),
                phone: $("input[name='phone']").val(),
                select: $("select[name='item']").val(),
                pipeline: $("select[name='pipeline']").val(),
                p_value: $("input[name='p_value']").val(),
                autoweboffice_lead_id: $("input[name='autoweboffice_lead_id']").val(),
                autoweboffice_lead_id_abmva: $("input[name='autoweboffice_lead_id_abmva']").val(),
                lead_id: $("input[name='lead_id']").val(),
                autoweboffice_id: $("input[name='autoweboffice_id']").val(),
                autoweboffice_id_abmva: $("input[name='autoweboffice_id_abmva']").val(),
                contact_id: $("input[name='contact_id']").val(),
                entity: $("input[name='entity']").val(),
                index: $("input[name='index']").val(),
                send: $('#sendMail').is(':checked'),
            },
            function (msg) {
                console.log(msg);
                if (msg == '') {
                    alert('Счет создан');
                } else {
                    alert('Проверьте правильность заполнения полей');
                }

                $('#send').prop('disabled', false);
            },
            'text',
        );
    };

    this.resendInfo = function (person_name, settings) {
        // Отправка собранной информации
        $.post(
            'https://mastervision.su/integration/bill_widget_lead/resend.php',
            {
                // Передаем POST данные$('td[name=tcol1]')
                autoweboffice_lead_id: $("input[name='autoweboffice_lead_id']").val(),
            },
            function (msg) {
                console.log(msg);
                if (msg == '') {
                    alert('Счет пересохранен');
                } else {
                    alert('Проверьте autoweboffice_lead_id');
                }
            },
            'text',
        );
    };

    // self.getTemplate = function (template, params, callback) {
    //     params = typeof params == 'object' ? params : {};
    //     template = template || '';

    //     return self.render(
    //         {
    //             href: '/templates/' + template + '.twig',
    //             base_path: self.params.path, //тут обращение к объекту виджет вернет /widgets/#WIDGET_NAME#
    //             load: callback, //вызов функции обратного вызова
    //         },
    //         params,
    //     ); //параметры для шаблона
    // };

    this.callbacks = {
        init: function () {
            console.log('init');
            return true;
        },

        bind_actions: () => {
            $(document).on('click', '#send', function () {
                self.sendInfo();
            });

            $('#resend').on('click', function () {
                self.resendInfo();
            });

            $(document).ready(function () {
                $('#e1').select2({
                    placeholder: 'Выберите товар',
                    allowClear: true,
                });

                $('#pipeline').select2({
                    placeholder: 'Выберите воронку',
                    allowClear: true,
                });
            });

            // $("input[name='phone']").val($('.js-linked-with-actions[data-pei-code="phone"] input').val());
            // $("input[name='email']").val($('.js-linked-with-actions[data-pei-code="email"] input').val());
            // $("input[name='name']").val($('input[name="contact[FN]"]').val());
            // $("input[name='surname']").val($('input[name="contact[LN]"]').val());

            // if (AMOCRM.data.current_entity && AMOCRM.data.current_entity === 'leads') {
            //     $("input[name='autoweboffice_lead_id']").val($('input[name="CFV[323499]"]').val());
            //     $("input[name='lead_id']").val(AMOCRM.data.current_card.id);
            //     $("input[name='entity']").val('leads');
            // }

            // if (AMOCRM.data.current_entity && AMOCRM.data.current_entity === 'contacts') {
            //     $("input[name='autoweboffice_id']").val($('input[name="CFV[314753]"]').val());
            //     $("input[name='contact_id']").val(AMOCRM.data.current_card.id);
            //     $("input[name='entity']").val('contacts');
            //     $('#resend').prop('disabled', true);
            // }

            return true;
        },

        render: async () => {
            const goods = await $.get('https://api.amentory.ru:5003/api/awo_goods');

            var render_data =
                `<style>
                    .amentory-widget-form {
                        box-sizing: border-box;
                        width: 100%;
                    }

                    .amentory-widget-form__title {
                        font-size: 20px;
                        margin: 12px 0 8px 0;
                        display: block;
                        padding-bottom: 8px;
                        border-bottom: 1px solid #000;
                    }

                    .amentory-widget-form__subtitle {
                        font-size: 14px;
                        display: block;
                        padding-bottom: 8px;
                    }

                    .amentory-widget-input {
                        width: 100%;
                        font-size: 16px;
                        padding: 8px;
                        border-radius: 12px;
                        box-sizing: border-box;
                        margin-bottom: 8px;
                    }

                    .amentory-widget-input--disabled {
                        pointer-events: none;
                        opacity: 0.8;
                    }

                    .amentory-widget-checkbox {
                        display: flex;
                        align-items: center;
                        cursor: pointer;
                        font-size: 16px;
                        user-select: none;
                        margin: 12px 0;
                    }

                    .amentory-widget-checkbox input {
                        display: none;
                    }

                    .amentory-widget-checkbox span {
                        width: 20px;
                        height: 20px;
                        border: 1px solid #c5c5c5;
                        border-radius: 3px;
                        margin-right: 8px;
                        position: relative;
                        background: #fff;
                        transition: all 0.2s ease;
                    }

                    .amentory-widget-checkbox input:checked + span {
                        background: #4c8bf7;
                        border-color: #4c8bf7;
                    }

                    .amentory-widget-checkbox input:checked + span::after {
                        content: "";
                        position: absolute;
                        left: 7.5px;
                        top: 4px;
                        width: 4px;
                        height: 8px;
                        border: solid #fff;
                        border-width: 0 2px 2px 0;
                        transform: rotate(45deg);
                    }

                    .amentory-widget-btn {
                        width: 100%;
                        font-weight: 700;
                        font-size: 16px;
                        padding: 12px 8px;
                        color: #ffffff;
                        background-color: #3634DD;
                        border-radius: 12px;"
                    }
                </style>` +
                '<form class="amentory-widget-form">' +
                '<span class="amentory-widget-form__title">Заполните поля счета</span>' +
                '<input type="text" placeholder="Фамилия" name="surname" class="amentory-widget-input">' +
                '<input type="text" placeholder="Имя" name="name" class="amentory-widget-input">' +
                '<input type="text" placeholder="Отчество" name="secondname" class="amentory-widget-input">' +
                '<input type="email" placeholder="E-mail" name="email" class="amentory-widget-input">' +
                '<input type="tel" placeholder="Телефон" name="phone" class="amentory-widget-input">' +
                '<input type="text" placeholder="Свободная цена" name="p_value" class="amentory-widget-input">' +
                '<span class="amentory-widget-form__subtitle">Индекс менеджера <br /> (заполняется автоматически)</span>' +
                '<input type="text" placeholder="Индекс" name="index" class="amentory-widget-input amentory-widget-input--disabled" disabled>' +
                '<input type="hidden" name="autoweboffice_lead_id" value="">' +
                '<input type="hidden" name="autoweboffice_lead_id_abmva" value="">' +
                '<input type="hidden" name="autoweboffice_id_abmva" value="">' +
                '<input type="hidden" name="lead_id" value="">' +
                '<input type="hidden" name="autoweboffice_id" value="">' +
                '<input type="hidden" name="contact_id" value="">' +
                '<input type="hidden" name="entity" value="">' +
                `<label class="amentory-widget-checkbox">
                    <input type="checkbox" id="sendMail">
                    <span></span>
                    Не отпр. email
                </label>` +
                '<select id="e1" name="item" class="amentory-widget-input">' +
                '<option disabled selected value="">Выберите товар</option>' +
                goods.map((good) => `<option value="${good.id_goods}">${good.goods}</option>`) +
                '</select>' +
                '</form>' +
                '<button id="send" class="amentory-widget-btn send">Отправить счет</button>';
            //  '<button id="resend" class="f12345 resend">Пересохранить</button>';

            self.render_template(
                {
                    caption: {
                        class_name: 'new_widget',
                    },
                    body: '',
                    render: render_data,
                },
                {
                    //goods
                },
            );

            $("input[name='phone']").val($('.js-linked-with-actions[data-pei-code="phone"] input').val());
            $("input[name='email']").val($('.js-linked-with-actions[data-pei-code="email"] input').val());
            $("input[name='name']").val($('input[name="contact[FN]"]').val());
            $("input[name='surname']").val($('input[name="contact[LN]"]').val());
            $("input[name='index']").val($('.js-copy-account-id').attr('data-clipboard-text') ?? '');

            if (AMOCRM.data.current_entity && AMOCRM.data.current_entity === 'leads') {
                $("input[name='autoweboffice_lead_id']").val($('input[name="CFV[323499]"]').val());
                $("input[name='autoweboffice_lead_id_abmva']").val($('input[name="CFV[602517]"]').val());
                $("input[name='lead_id']").val(AMOCRM.data.current_card.id);
                $("input[name='entity']").val('leads');
            }

            if (AMOCRM.data.current_entity && AMOCRM.data.current_entity === 'contacts') {
                $("input[name='autoweboffice_id']").val($('input[name="CFV[314753]"]').val());
                $("input[name='autoweboffice_id_abmva']").val($('input[name="CFV[602521]"]').val());
                $("input[name='contact_id']").val(AMOCRM.data.current_card.id);
                $("input[name='entity']").val('contacts');
                $('#resend').prop('disabled', true);
            }

            return true;
        },

        settings: function () {
            return true;
        },

        onSave: function () {
            alert('click');
            return true;
        },

        destroy: function () {},

        contacts: {
            //select contacts in list and clicked on widget name
            selected: function () {
                console.log('contacts');
            },
        },

        leads: {
            //select leads in list and clicked on widget name
            selected: function () {
                console.log('leads');
            },
        },

        tasks: {
            //select taks in list and clicked on widget name
            selected: function () {
                console.log('tasks');
            },
        },
    };
    return this;
};

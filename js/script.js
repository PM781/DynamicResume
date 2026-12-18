$(document).ready(function () {

  // put my details on the page
  $('.my-name').text(details.name);
  $('.my-email').text(details.email).attr('href', 'mailto:' + details.email);
  document.title = document.title + ' | ' + details.name;

  setLink($('#github'), details.github);
  setLink($('#linkedin'), details.linkedin);
  $('.project-link').each(function () {
    setLink($(this), details.projects[$(this).data('project')]);
  });

  function setLink(link, url) {
    if (url) {
      link.attr('href', url);
    } else {
      link.parent().hide();
    }
  }

  // menu on small screens
  $('#menu-button').on('click', function () {
    $('#menu').slideToggle(200);
    $(this).attr('aria-expanded', $(this).attr('aria-expanded') === 'false');
  });

  // home page: say hello in the six languages I speak
  const greetings = ['Hello', 'नमस्कार', 'ನಮಸ್ಕಾರ', 'नमस्ते', 'Ciao', 'こんにちは'];
  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;

  if ($('#greeting').length && !lessMotion) {
    setInterval(function () {
      current = (current + 1) % greetings.length;
      $('#greeting').fadeOut(400, function () {
        $(this).text(greetings[current]).fadeIn(400);
      });
    }, 2800);
  }

  // home page: the bookshelf
  function openBook(name) {
    $('.spine').removeClass('open').attr('aria-pressed', 'false');
    $('.spine[data-book="' + name + '"]').addClass('open').attr('aria-pressed', 'true');
    $('#open-book article').hide();
    $('#' + name).fadeIn(300);
  }

  if ($('.shelf').length) {
    openBook('code');
    $('.spine').on('click', function () {
      openBook($(this).data('book'));
    });
  }

  // projects page: open and close the details
  $('.project-details').hide();
  $('.more').on('click', function () {
    const open = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !open).text(open ? 'Read more' : 'Close');
    $(this).next('.project-details').slideToggle(250);
  });

  // resume page
  $('#print').on('click', function () {
    window.print();
  });

  // contact page: check the letter, then open it in the visitor's email app
  $('#sent').hide();

  $('#letter input, #letter textarea').on('input', function () {
    $('#' + this.id + '-error').text('');
  });

  $('#letter').on('submit', function (e) {
    e.preventDefault();
    const from = $('#from').val().trim();
    const subject = $('#subject').val().trim();
    const message = $('#message').val().trim();

    $('#from-error').text(from ? '' : 'Please add your name');
    $('#subject-error').text(subject ? '' : 'Please add a subject');
    $('#message-error').text(message ? '' : 'Please write a few words');

    if (!from || !subject || !message) {
      $(this).find('input, textarea').filter(function () {
        return $(this).val().trim() === '';
      }).first().trigger('focus');
      return;
    }

    window.location.href = 'mailto:' + details.email +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(message + '\n\n' + from);
    $('#sent').slideDown(200);
  });
});
